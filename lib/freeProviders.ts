// Free AI providers for the AI doctor, called over plain HTTP (no extra packages).
// Server-only: these read secret keys from the environment.

export interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

export class ProviderError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Reads a Server-Sent Events body and yields each `data:` payload. */
async function* sseData(res: Response): AsyncGenerator<string> {
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (line.startsWith("data:")) yield line.slice(5).trim();
    }
  }
}

async function check(res: Response, provider: string) {
  if (res.ok && res.body) return;
  const detail = await res.text().catch(() => "");
  throw new ProviderError(res.status, `${provider} ${res.status}: ${detail.slice(0, 300)}`);
}

/** Google Gemini (free key from aistudio.google.com). */
export async function* streamGemini(system: string, messages: ChatMsg[], signal: AbortSignal): AsyncGenerator<string> {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      signal,
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: 4000 },
      }),
    },
  );
  await check(res, "Gemini");
  for await (const data of sseData(res)) {
    try {
      const json = JSON.parse(data);
      for (const part of json.candidates?.[0]?.content?.parts ?? []) {
        if (typeof part.text === "string" && !part.thought) yield part.text;
      }
    } catch {
      // ignore keep-alives and partial lines
    }
  }
}

/** Groq (free key from console.groq.com), OpenAI-compatible endpoint. */
export async function* streamGroq(system: string, messages: ChatMsg[], signal: AbortSignal): AsyncGenerator<string> {
  const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model,
      stream: true,
      max_tokens: 4000,
      messages: [{ role: "system", content: system }, ...messages],
    }),
  });
  await check(res, "Groq");
  for await (const data of sseData(res)) {
    if (data === "[DONE]") return;
    try {
      const text = JSON.parse(data).choices?.[0]?.delta?.content;
      if (text) yield text;
    } catch {
      // ignore partial lines
    }
  }
}
