"use client";

import { FormEvent, Fragment, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { FLAG_LABELS, Flag } from "@/lib/data";
import { OPEN_DOCTOR_EVENT } from "@/lib/doctor";
import { useLocalState } from "@/lib/useLocalState";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What fruits are good for ulcer?",
  "I have typhoid. What should I eat?",
  "Which herbs help with high cholesterol?",
  "Is bitter leaf safe with my medicine?",
  "Natural ways to manage arthritis pain",
];

/** Tiny markdown: paragraphs, "- " bullets and **bold**. Enough for chat replies without a dependency. */
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}
const BULLET = /^\s*([-*•]|\d+\.)\s+/;

function Markdown({ text }: { text: string }) {
  // Group consecutive bullet lines into lists and other lines into paragraphs, line by line,
  // so "**Heading:**" followed directly by bullets renders correctly.
  const groups: { list: boolean; lines: string[] }[] = [];
  for (const line of text.trim().split("\n")) {
    if (!line.trim()) {
      groups.push({ list: false, lines: [] });
      continue;
    }
    const list = BULLET.test(line);
    const last = groups[groups.length - 1];
    if (last && last.list === list && last.lines.length) last.lines.push(line);
    else groups.push({ list, lines: [line] });
  }
  return (
    <div className="space-y-2">
      {groups
        .filter((g) => g.lines.length)
        .map((g, i) =>
          g.list ? (
            <ul key={i} className="ml-4 list-disc space-y-1 marker:text-leaf-500">
              {g.lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(BULLET, ""))}</li>
              ))}
            </ul>
          ) : (
            <p key={i}>
              {g.lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {renderInline(l.replace(/^#+\s*/, ""))}
                </Fragment>
              ))}
            </p>
          ),
        )}
    </div>
  );
}

export default function DoctorChat({ flags }: { flags: Flag[] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [conditions, setConditions] = useLocalState<string[]>("herbwise:conditions", []);
  const [conditionDraft, setConditionDraft] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy) return;
      const history: Msg[] = [...messages, { role: "user", content: question }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const res = await fetch("/api/doctor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, flags, conditions }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) throw new Error(String(res.status));
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let answer = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          setMessages([...history, { role: "assistant", content: answer }]);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setMessages([...history, { role: "assistant", content: "⚠️ I couldn't reach the AI doctor. Please try again." }]);
        }
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages, flags, conditions],
  );

  // Open from anywhere on the page, e.g. "Ask the AI doctor about Ginger".
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) setTimeout(() => sendRef.current(q), 50);
    };
    window.addEventListener(OPEN_DOCTOR_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DOCTOR_EVENT, onOpen);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const addCondition = (e: FormEvent) => {
    e.preventDefault();
    const c = conditionDraft.trim();
    if (c && !conditions.some((x) => x.toLowerCase() === c.toLowerCase())) setConditions([...conditions, c]);
    setConditionDraft("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const profile = [...flags.map((f) => FLAG_LABELS[f]), ...conditions];

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="doctor-panel"
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-leaf-900 py-3 pl-3 pr-5 font-semibold text-white shadow-2xl shadow-leaf-900/40 transition-all duration-300 hover:-translate-y-1 hover:bg-leaf-800 ${
          open ? "pointer-events-none translate-y-4 opacity-0" : ""
        }`}
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 text-lg">
          <span aria-hidden className="absolute inset-0 animate-ring-pulse rounded-full bg-leaf-400" />
          <span aria-hidden className="relative">🩺</span>
        </span>
        Ask the AI doctor
      </button>

      {/* Panel */}
      {open && (
        <section
          id="doctor-panel"
          role="dialog"
          aria-label="AI doctor chat"
          className="fixed inset-x-2 bottom-2 z-50 flex h-[min(42rem,calc(100dvh-1rem))] animate-slide-up flex-col overflow-hidden rounded-3xl bg-cream-50 shadow-2xl shadow-leaf-950/30 ring-1 ring-leaf-900/10 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[26rem]"
        >
          {/* Header */}
          <header className="relative overflow-hidden bg-gradient-to-br from-leaf-800 via-leaf-700 to-leaf-900 px-5 pb-4 pt-5 text-white">
            <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 animate-blob rounded-full bg-turmeric-300/30 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-2xl backdrop-blur">
                🩺
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-leaf-300 ring-2 ring-leaf-800" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-lg font-bold leading-tight">HerbWise AI doctor</h2>
                <p className="text-xs text-white/70">Ask about any condition, food or herb</p>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={() => {
                    abortRef.current?.abort();
                    setMessages([]);
                  }}
                  className="rounded-lg px-2 py-1 text-xs text-white/80 hover:bg-white/10"
                >
                  New chat
                </button>
              )}
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-lg text-xl hover:bg-white/10">
                ×
              </button>
            </div>

            {/* Conditions: anything, not just the checklist */}
            <div className="relative mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">My conditions</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {profile.length === 0 && <span className="text-xs text-white/60">None added yet</span>}
                {flags.map((f) => (
                  <span key={f} className="rounded-full bg-white/15 px-2.5 py-1 text-xs">
                    {FLAG_LABELS[f]}
                  </span>
                ))}
                {conditions.map((c) => (
                  <span key={c} className="inline-flex animate-pop items-center gap-1 rounded-full bg-turmeric-300 px-2.5 py-1 text-xs font-medium text-leaf-950">
                    {c}
                    <button onClick={() => setConditions(conditions.filter((x) => x !== c))} aria-label={`Remove ${c}`} className="opacity-60 hover:opacity-100">
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <form onSubmit={addCondition} className="mt-2 flex gap-1.5">
                <input
                  value={conditionDraft}
                  onChange={(e) => setConditionDraft(e.target.value)}
                  placeholder="Add any condition, e.g. ulcer, asthma, sickle cell"
                  aria-label="Add a health condition"
                  maxLength={80}
                  className="min-w-0 flex-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs text-white placeholder:text-white/50 focus:bg-white/20 focus:outline-none"
                />
                <button className="rounded-xl bg-white/15 px-3 text-xs font-semibold hover:bg-white/25">Add</button>
              </form>
            </div>
          </header>

          {/* Messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.length === 0 && (
              <div className="animate-fade-up">
                <div className="rounded-2xl rounded-tl-md bg-white p-4 text-sm shadow-sm ring-1 ring-leaf-900/5">
                  <p>
                    Hi! 👋 I can help with <strong>any health condition</strong>: which fruits and herbs may help, how much is safe, and what to
                    avoid with your medicines.
                  </p>
                  <p className="mt-2 text-xs text-leaf-800/60">I&apos;m an AI, not a real doctor. For a diagnosis or treatment, see a health professional.</p>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-leaf-800/50">Try asking</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="animate-fade-up rounded-full bg-white px-3 py-1.5 text-left text-xs font-medium text-leaf-800 ring-1 ring-leaf-900/10 transition hover:-translate-y-0.5 hover:bg-leaf-50 hover:ring-leaf-400"
                      style={{ animationDelay: `${150 + i * 60}ms` }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex animate-slide-up justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-leaf-800 px-4 py-2.5 text-sm text-white shadow-sm">{m.content}</p>
                </div>
              ) : (
                <div key={i} className="flex animate-slide-up gap-2">
                  <span aria-hidden className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-100 text-sm">
                    🩺
                  </span>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed shadow-sm ring-1 ring-leaf-900/5">
                    {m.content ? (
                      <Markdown text={m.content} />
                    ) : (
                      <span className="flex gap-1 py-1" aria-label="The AI doctor is typing">
                        {[0, 150, 300].map((d) => (
                          <span key={d} className="h-2 w-2 animate-bounce-dot rounded-full bg-leaf-500" style={{ animationDelay: `${d}ms` }} />
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>

          {/* Composer */}
          <form onSubmit={onSubmit} className="border-t border-leaf-900/5 bg-white p-3">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                maxLength={4000}
                placeholder="Describe your condition or ask a question..."
                aria-label="Message the AI doctor"
                className="max-h-32 min-h-[2.75rem] flex-1 resize-none rounded-2xl bg-cream-100 px-4 py-3 text-sm placeholder:text-leaf-800/40 focus:outline-none focus:ring-2 focus:ring-leaf-500"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={() => abortRef.current?.abort()}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-zobo-100 text-zobo-700 transition hover:bg-zobo-200"
                  aria-label="Stop"
                >
                  ■
                </button>
              ) : (
                <button
                  disabled={!input.trim()}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-900 text-white transition hover:bg-leaf-800 disabled:opacity-40"
                  aria-label="Send"
                >
                  ↑
                </button>
              )}
            </div>
            <p className="mt-2 text-center text-[10px] text-leaf-800/50">
              General information only. In an emergency, go to the nearest hospital or call 112.
            </p>
          </form>
        </section>
      )}
    </>
  );
}
