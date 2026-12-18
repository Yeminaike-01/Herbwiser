"use client";

import { FLAG_ICONS, FLAG_LABELS, Item } from "@/lib/data";
import { LEVEL_COPY, Verdict } from "@/lib/rules";
import { askDoctor } from "@/lib/doctor";
import type { Photo } from "@/lib/photos";
import PhotoArt from "./PhotoArt";
import Sheet from "./Sheet";

interface Props {
  item: Item | null;
  photo?: Photo;
  verdict: Verdict | null;
  inBasket: number;
  onClose: () => void;
  onAdd: () => void;
}

export default function ItemDrawer({ item, photo, verdict, inBasket, onClose, onAdd }: Props) {
  if (!item || !verdict) return <Sheet open={false} onClose={onClose} title="">{null}</Sheet>;
  const copy = LEVEL_COPY[verdict.level];

  return (
    <Sheet open onClose={onClose} title={item.name}>
      <PhotoArt
        key={item.id}
        photo={photo}
        emoji={item.emoji}
        gradient={item.gradient}
        emojiClass="text-[7rem] animate-float"
        drift
        className="h-72 shrink-0"
      />

      <div className="space-y-6 p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-leaf-600">{item.kind}</p>
          <h2 className="font-display text-3xl font-extrabold">{item.name}</h2>
          <p className="mt-1 text-leaf-800/75">{item.tagline}</p>
          <span className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${copy.badge}`}>
            <span aria-hidden>{copy.icon}</span> {copy.label}
          </span>
        </div>

        {verdict.notes.length > 0 && (
          <section>
            <h3 className="font-display text-lg font-bold">For your profile</h3>
            <ul className="mt-2 space-y-2">
              {verdict.notes.map((n) => (
                <li key={n.flag} className={`flex gap-3 rounded-2xl px-4 py-3 text-sm ${LEVEL_COPY[n.level].badge}`}>
                  <span aria-hidden className="text-lg">{FLAG_ICONS[n.flag]}</span>
                  <span>
                    <strong>{FLAG_LABELS[n.flag]}:</strong> {n.note}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-900/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-leaf-600">Usual amount</p>
            <p className="mt-1 text-sm">{item.typical}</p>
          </div>
          <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-900/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zobo-600">Upper limit</p>
            <p className="mt-1 text-sm">{item.max}</p>
          </div>
          <div className="col-span-2 rounded-2xl bg-white p-4 ring-1 ring-leaf-900/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-leaf-600">How to take it</p>
            <p className="mt-1 text-sm">{item.how}</p>
          </div>
        </section>

        <section>
          <h3 className="font-display text-lg font-bold">Traditionally enjoyed for</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.uses.map((u) => (
              <span key={u} className="rounded-full bg-leaf-100 px-3 py-1 text-sm text-leaf-800">
                {u}
              </span>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl bg-leaf-900 p-5 text-cream-50">
          <div aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-turmeric-400/30 blur-2xl" />
          <p className="relative text-xs font-semibold uppercase tracking-wider text-turmeric-300">Try this recipe</p>
          <h3 className="relative mt-1 font-display text-xl font-bold">{item.recipe.name}</h3>
          <p className="relative mt-2 text-sm text-cream-100/85">{item.recipe.steps}</p>
        </section>

        <button
          onClick={onAdd}
          className="w-full rounded-2xl bg-turmeric-300 px-5 py-4 font-semibold text-leaf-950 shadow-lg shadow-turmeric-400/30 transition hover:-translate-y-0.5 hover:bg-turmeric-200"
        >
          🧺 Add 1 serving ({item.serving.unit}) to today
          {inBasket > 0 && <span className="ml-1 opacity-70">· {inBasket} so far</span>}
        </button>
        <button
          onClick={() => askDoctor(`Is ${item.name.toLowerCase()} safe for me, and how much can I have?`)}
          className="w-full rounded-2xl bg-white px-5 py-4 font-semibold text-leaf-900 ring-1 ring-leaf-900/10 transition hover:-translate-y-0.5 hover:bg-leaf-50"
        >
          🩺 Ask the AI doctor about {item.name}
        </button>
      </div>
    </Sheet>
  );
}
