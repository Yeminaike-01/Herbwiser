"use client";

import { FLAG_ICONS, FLAG_LABELS, Flag } from "@/lib/data";
import { askDoctor } from "@/lib/doctor";

interface Props {
  flags: Flag[];
  onToggle: (flag: Flag) => void;
  onClear: () => void;
}

export default function ProfilePanel({ flags, onToggle, onClear }: Props) {
  return (
    <section
      aria-labelledby="profile-title"
      className="relative overflow-hidden rounded-3xl bg-white/80 p-5 shadow-xl shadow-leaf-900/5 ring-1 ring-leaf-900/5 backdrop-blur"
    >
      <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-leaf-200/60 blur-2xl" />
      <div className="relative flex items-baseline justify-between">
        <h2 id="profile-title" className="font-display text-xl font-bold">Your health profile</h2>
        {flags.length > 0 && (
          <button onClick={onClear} className="text-sm font-medium text-leaf-600 underline underline-offset-2 hover:text-leaf-800">
            Clear all
          </button>
        )}
      </div>
      <p className="relative mt-1 text-sm text-leaf-800/75">
        Tick anything that applies. We remember it on this device only.
      </p>
      <div className="relative mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {(Object.keys(FLAG_LABELS) as Flag[]).map((flag) => {
          const on = flags.includes(flag);
          return (
            <label
              key={flag}
              className={`group flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-200 ${
                on
                  ? "border-leaf-500 bg-gradient-to-r from-leaf-50 to-leaf-100 shadow-sm"
                  : "border-leaf-900/10 hover:-translate-y-0.5 hover:border-leaf-300 hover:bg-leaf-50"
              }`}
            >
              <input type="checkbox" checked={on} onChange={() => onToggle(flag)} className="peer sr-only" />
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-lg transition-transform ${
                  on ? "scale-110 bg-white shadow" : "bg-cream-100 group-hover:scale-105"
                }`}
                aria-hidden
              >
                {FLAG_ICONS[flag]}
              </span>
              <span className="flex-1 text-sm font-medium leading-tight">{FLAG_LABELS[flag]}</span>
              <span
                aria-hidden
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-turmeric-600 ${
                  on ? "bg-leaf-600 text-white" : "bg-leaf-900/5 text-transparent"
                }`}
              >
                ✓
              </span>
            </label>
          );
        })}
      </div>
      <button
        onClick={() => askDoctor()}
        className="group relative mt-4 flex w-full items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-leaf-800 to-leaf-600 p-3 text-left text-white shadow-lg shadow-leaf-900/20 transition hover:-translate-y-0.5"
      >
        <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-lg">🩺</span>
        <span className="flex-1 text-sm leading-tight">
          <span className="block font-semibold">Condition not listed?</span>
          <span className="text-xs text-white/75">Ask the AI doctor about anything</span>
        </span>
        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </section>
  );
}
