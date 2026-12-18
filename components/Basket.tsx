"use client";

import { Flag, ITEMS } from "@/lib/data";
import { evaluate, LEVEL_COPY } from "@/lib/rules";
import Sheet from "./Sheet";

interface Props {
  open: boolean;
  onClose: () => void;
  basket: Record<string, number>;
  flags: Flag[];
  onChange: (id: string, delta: number) => void;
  onClear: () => void;
}

export default function Basket({ open, onClose, basket, flags, onChange, onClear }: Props) {
  const entries = ITEMS.filter((i) => (basket[i.id] ?? 0) > 0).map((item) => ({
    item,
    count: basket[item.id],
    verdict: evaluate(item, flags),
  }));
  const over = entries.filter((e) => e.count > e.item.serving.max);
  const flagged = entries.filter((e) => e.verdict.level !== "ok");
  const allGood = entries.length > 0 && over.length === 0 && flagged.length === 0;

  return (
    <Sheet open={open} onClose={onClose} title="Today's basket">
      <div className="bg-gradient-to-br from-turmeric-100 via-cream-100 to-leaf-100 px-6 pb-6 pt-8">
        <p className="text-4xl" aria-hidden>🧺</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold">Today&apos;s basket</h2>
        <p className="mt-1 text-sm text-leaf-800/75">
          Add what you plan to eat or drink today. We&apos;ll tell you if anything goes over the upper limit or needs a word with your
          doctor.
        </p>
      </div>

      <div className="flex-1 space-y-4 p-6">
        {entries.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-leaf-900/10 p-8 text-center">
            <p className="text-5xl" aria-hidden>🥗</p>
            <p className="mt-3 font-display text-lg font-bold">Your basket is empty</p>
            <p className="mt-1 text-sm text-leaf-800/70">Tap the + on any fruit or herb to start.</p>
          </div>
        ) : (
          <>
            <div
              className={`rounded-2xl p-4 text-sm font-medium ${
                allGood ? "bg-leaf-100 text-leaf-800" : over.length ? "bg-zobo-100 text-zobo-700" : "bg-turmeric-100 text-turmeric-600"
              }`}
              aria-live="polite"
            >
              {allGood && "✓ Looking good! Everything is within the usual limits for you."}
              {over.length > 0 && `✕ Over the upper limit: ${over.map((o) => o.item.name).join(", ")}.`}
              {over.length === 0 && flagged.length > 0 && `? Check with your doctor about: ${flagged.map((f) => f.item.name).join(", ")}.`}
            </div>

            <ul className="space-y-3">
              {entries.map(({ item, count, verdict }) => {
                const pct = Math.min(100, (count / item.serving.max) * 100);
                const isOver = count > item.serving.max;
                return (
                  <li key={item.id} className="rounded-2xl bg-white p-4 ring-1 ring-leaf-900/5">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-2xl ${item.gradient}`} aria-hidden>
                        {item.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{item.name}</p>
                        <p className="text-xs text-leaf-800/60">
                          {count} × {item.serving.unit} · limit {item.serving.max}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 rounded-xl bg-cream-100 p-1">
                        <button
                          onClick={() => onChange(item.id, -1)}
                          aria-label={`Remove a serving of ${item.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg font-bold hover:bg-white"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-display font-bold">{count}</span>
                        <button
                          onClick={() => onChange(item.id, 1)}
                          aria-label={`Add a serving of ${item.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg font-bold hover:bg-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-leaf-900/5">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isOver ? "bg-zobo-500" : pct >= 75 ? "bg-turmeric-400" : "bg-leaf-500"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    {verdict.level !== "ok" && (
                      <p className={`mt-2 rounded-lg px-2.5 py-1.5 text-xs ${LEVEL_COPY[verdict.level].badge}`}>
                        {LEVEL_COPY[verdict.level].label}: {verdict.notes[0]?.note}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>

            <button onClick={onClear} className="w-full rounded-xl py-3 text-sm font-medium text-leaf-600 underline underline-offset-2">
              Empty basket
            </button>
          </>
        )}
      </div>
    </Sheet>
  );
}
