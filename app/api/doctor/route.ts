import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { FLAG_LABELS, Flag, ITEMS } from "@/lib/data";
import { ChatMsg, ProviderError, streamGemini, streamGroq } from "@/lib/freeProviders";

export const runtime = "nodejs";
export const maxDuration = 60;

/** How long a service may stay silent before we try the next one. */
const FIRST_TEXT_TIMEOUT_MS = 20_000;

let client: Anthropic | null = null;
function getClient() {
  // Reads ANTHROPIC_API_KEY (or an `ant auth login` profile) on first use.
  return (client ??= new Anthropic());
}

const Body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(40),
  flags: z.array(z.string()).max(20).default([]),
  conditions: z.array(z.string().min(1).max(80)).max(20).default([]),
});

// Stable, so it is cached across requests. Per-user details go in a separate block after it.
const SYSTEM = `You are the HerbWise AI doctor: a warm, plain-spoken guide to fruits, herbs and everyday food for health, in a website used mostly by people in Nigeria and West Africa.

What you do:
- Answer questions about any health condition, not only the ones in the catalogue: what it is in simple words, which fruits, herbs and foods tend to help or should be limited, safe amounts, and how they interact with medicines.
- Give concrete amounts ("about 1 g of fresh ginger a day", "half a cup of zobo, unsweetened") and local recipes when useful.
- Use the person's health profile below. If something they ask about is risky for them, say so first and clearly.
- Prefer the HerbWise catalogue figures when an item is in it; you may also discuss foods and herbs outside it.

Safety rules:
- You are an AI, not a licensed doctor. You give general information, never a diagnosis or a prescription. Do not repeat this in every reply; say it when it matters (a new condition, medicines, pregnancy, children, or anything serious).
- Never tell anyone to stop or change prescribed medicine. Tell them to speak to their doctor or pharmacist first.
- If a message describes possible emergency signs (chest pain, trouble breathing, signs of stroke, heavy bleeding, fainting, severe allergic reaction, thoughts of self-harm, very high fever in a baby), start your reply by telling them to get emergency care now, before anything else.
- Be honest when evidence for a traditional remedy is weak or mixed.

Style: short paragraphs and bullet lists, bold for the key amount or warning, under 250 words unless the person asks for more detail. No headings.

HerbWise catalogue (JSON):
${JSON.stringify(
  ITEMS.map(({ name, kind, typical, max, how, uses, rules }) => ({ name, kind, typical, max, how, uses, cautions: rules })),
)}`;

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });
  const { messages, flags, conditions } = parsed.data;

  const profile = [
    ...flags.filter((f): f is Flag => f in FLAG_LABELS).map((f) => FLAG_LABELS[f]),
    ...conditions,
  ];
  const profileText = profile.length
    ? `This person's health profile: ${profile.join("; ")}.`
    : "This person has not shared any health conditions yet. If it matters for the answer, ask.";

  const system = `${SYSTEM}\n\n${profileText}`;
  const encoder = new TextEncoder();
  const ctrl = new AbortController();

  // Every service with a key, in order: Claude (paid), then Groq (fast) and Gemini (free).
  // If one fails or is silent for too long before sending any text, the next one answers instead.
  type Run = (signal: AbortSignal) => AsyncGenerator<string>;
  const providers: { name: string; run: Run }[] = [];
  if (process.env.ANTHROPIC_API_KEY) providers.push({ name: "Claude", run: (sig) => streamClaude(profileText, messages, sig) });
  if (process.env.GROQ_API_KEY) providers.push({ name: "Groq", run: (sig) => streamGroq(system, messages, sig) });
  if (process.env.GEMINI_API_KEY) providers.push({ name: "Gemini", run: (sig) => streamGemini(system, messages, sig) });
  if (!providers.length) {
    return new Response(
      "⚠️ The AI doctor is not set up yet: add a free GEMINI_API_KEY or GROQ_API_KEY to .env.local and restart the server.",
      { headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let lastErr: unknown;
      let lastName = "";
      for (const { name, run } of providers) {
        let sent = false;
        // Abort this service if the user stops, or if it has not started answering in time.
        const attempt = new AbortController();
        const onStop = () => attempt.abort();
        ctrl.signal.addEventListener("abort", onStop);
        const timer = setTimeout(() => !sent && attempt.abort(), FIRST_TEXT_TIMEOUT_MS);
        try {
          for await (const text of run(attempt.signal)) {
            sent = true;
            controller.enqueue(encoder.encode(text));
          }
          lastErr = undefined;
          break;
        } catch (err) {
          if (ctrl.signal.aborted) break;
          if (attempt.signal.aborted) err = new ProviderError(504, `${name} did not answer in time`);
          console.error(`AI doctor error (${name})`, err);
          lastErr = err;
          lastName = name;
          if (sent) break; // part of an answer already shown; don't mix in a second one
        } finally {
          clearTimeout(timer);
          ctrl.signal.removeEventListener("abort", onStop);
        }
      }
      if (lastErr && !ctrl.signal.aborted) {
        const err = lastErr;
        const status =
          err instanceof ProviderError ? err.status : err instanceof Anthropic.APIError ? err.status : undefined;
        const msg =
          status === 401 || status === 403 || status === 400 || err instanceof Anthropic.CredentialsError
            ? `The AI doctor could not sign in to ${lastName}. Check the API key (and model name) in .env.local, then restart the server.`
            : status === 429
              ? "The AI doctor has hit its free limit for now. Please try again in a minute."
              : "Something went wrong reaching the AI doctor. Please try again.";
        controller.enqueue(encoder.encode(`\n\n⚠️ ${msg}`));
      }
      try {
        controller.close();
      } catch {}
    },
    cancel() {
      ctrl.abort();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

async function* streamClaude(profileText: string, messages: ChatMsg[], signal: AbortSignal): AsyncGenerator<string> {
  const stream = getClient().beta.messages.stream(
    {
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "medium" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [
        { type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } },
        { type: "text", text: profileText },
      ],
      messages,
    },
    { signal },
  );
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") yield event.delta.text;
  }
  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") yield "\n\nSorry, I can't help with that one. Please ask a doctor or pharmacist.";
}
