"use client";

import { MouseEvent } from "react";
import { Item } from "@/lib/data";
import type { Photo } from "@/lib/photos";
import { LEVEL_COPY, Verdict } from "@/lib/rules";
import PhotoArt from "./PhotoArt";

interface Props {
  item: Item;
  photo?: Photo;
  verdict: Verdict;
  favourite: boolean;
  inBasket: number;
  index: number;
  onOpen: () => void;
  onFavourite: () => void;
  onAdd: () => void;
}

export default function ItemCard({ item, photo, verdict, favourite, inBasket, index, onOpen, onFavourite, onAdd }: Props) {
  const copy = LEVEL_COPY[verdict.level];

  const track = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <article
      onMouseMove={track}
      className="group relative flex animate-fade-up flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-leaf-900/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-leaf-900/10"
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      {/* Art */}
      <div className="relative h-44 overflow-hidden">
        <PhotoArt photo={photo} emoji={item.emoji} gradient={item.gradient} className="h-full w-full" />
        <div aria-hidden className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold text-leaf-900 backdrop-blur">
          {item.kind}
        </span>
        <button
          onClick={onFavourite}
          aria-pressed={favourite}
          aria-label={favourite ? `Remove ${item.name} from favourites` : `Save ${item.name} to favourites`}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/70 text-lg backdrop-blur transition hover:scale-110"
        >
          <span key={String(favourite)} className={favourite ? "animate-pop" : "grayscale opacity-60"}>
            {favourite ? "❤️" : "🤍"}
          </span>
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-tight">{item.name}</h3>
          <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${copy.badge}`}>
            <span aria-hidden>{copy.icon}</span> {copy.short}
          </span>
        </div>
        <p className="mt-1 text-sm text-leaf-800/70">{item.tagline}</p>

        <div className="mt-3 rounded-xl bg-cream-100 px-3 py-2 text-xs text-leaf-900">
          <span className="font-semibold">Usual:</span> {item.typical}
        </div>

        {verdict.notes.length > 0 && (
          <p className="mt-2 text-xs text-leaf-800/70">
            {verdict.notes.length} note{verdict.notes.length > 1 ? "s" : ""} for your profile
          </p>
        )}

        <div className="mt-auto flex gap-2 pt-4">
          <button
            onClick={onOpen}
            className="flex-1 rounded-xl bg-leaf-900 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf-800"
          >
            Details &amp; recipe
          </button>
          <button
            onClick={onAdd}
            aria-label={`Add a serving of ${item.name} to today's basket`}
            className="relative grid w-11 place-items-center rounded-xl bg-turmeric-100 text-lg transition hover:bg-turmeric-200"
          >
            +
            {inBasket > 0 && (
              <span
                key={inBasket}
                className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-leaf-600 px-1 text-[11px] font-bold text-white"
              >
                {inBasket}
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
