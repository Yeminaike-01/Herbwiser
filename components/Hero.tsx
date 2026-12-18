"use client";

import { ITEMS } from "@/lib/data";
import { askDoctor } from "@/lib/doctor";
import type { Photo } from "@/lib/photos";

const FLOATERS = [
  { id: "pineapple", e: "🍍", cls: "left-[3%] top-[20%] w-40 h-48", r: "-8deg", d: "0s" },
  { id: "ginger", e: "🫚", cls: "left-[9%] bottom-[8%] w-36 h-36", r: "6deg", d: "-3s" },
  { id: "watermelon", e: "🍉", cls: "right-[3%] top-[16%] w-44 h-52", r: "7deg", d: "-1.5s" },
  { id: "zobo", e: "🌺", cls: "right-[10%] bottom-[8%] w-36 h-40", r: "-6deg", d: "-5s" },
  { id: "lime", e: "🍋‍🟩", cls: "right-[24%] top-[4%] w-24 h-24", r: "10deg", d: "-2s" },
  { id: "moringa", e: "🌿", cls: "left-[22%] top-[3%] w-24 h-28", r: "-10deg", d: "-6s" },
];

export default function Hero({ photos }: { photos: Record<string, Photo> }) {
  const herbs = ITEMS.filter((i) => i.kind === "Herb").length;
  const fruits = ITEMS.length - herbs;

  return (
    <section id="top" className="relative isolate overflow-hidden px-4 pb-20 pt-32 sm:pt-40">
      {/* Animated gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-96 w-96 animate-blob rounded-full bg-leaf-300/50 blur-3xl" />
        <div className="absolute right-0 top-0 h-[28rem] w-[28rem] animate-blob rounded-full bg-turmeric-200/60 blur-3xl [animation-delay:-4s]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 animate-blob rounded-full bg-zobo-200/50 blur-3xl [animation-delay:-8s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(18,48,26,0.08)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {/* Floating produce: real photos when available, emoji otherwise */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        {FLOATERS.map((f, i) => {
          const photo = photos[f.id];
          return (
            <div
              key={f.id}
              className={`absolute animate-drift-card ${f.cls}`}
              style={{ ["--r" as string]: f.r, animationDelay: f.d }}
            >
              <div
                className="h-full w-full animate-fade-up overflow-hidden rounded-3xl bg-white p-1.5 shadow-2xl shadow-leaf-900/20 ring-1 ring-leaf-900/5"
                style={{ animationDelay: `${300 + i * 120}ms` }}
              >
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo.thumb} alt="" className="h-full w-full animate-kenburns rounded-[1.2rem] object-cover" style={{ backgroundColor: photo.color }} />
                ) : (
                  <span className="grid h-full w-full place-items-center rounded-[1.2rem] bg-cream-100 text-5xl">{f.e}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <p className="mx-auto inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-leaf-800 shadow-sm ring-1 ring-leaf-900/10 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf-500" />
          </span>
          Personal guide to {ITEMS.length} fruits &amp; herbs
        </p>

        <h1 className="mt-6 animate-fade-up font-display text-5xl font-extrabold leading-[1.05] tracking-tight [animation-delay:100ms] sm:text-7xl">
          Natural is delicious.
          <br />
          <span className="animate-shimmer text-gradient">Just know your amount.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg text-leaf-800/80 [animation-delay:200ms]">
          Tell us about your health and see how much ginger, zobo, pawpaw and more is right for you. Living with something not on
          our list? Our AI doctor can talk through any condition.
        </p>

        <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:300ms] sm:flex-row">
          <a
            href="#checker"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-leaf-900 px-7 py-4 font-semibold text-white shadow-xl shadow-leaf-900/25 transition hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            Check what&apos;s safe for me
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <button
            onClick={() => askDoctor()}
            className="group inline-flex items-center gap-2 rounded-2xl bg-white/80 px-7 py-4 font-semibold text-leaf-900 ring-1 ring-leaf-900/10 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
          >
            <span aria-hidden className="transition-transform group-hover:rotate-12">🩺</span>
            Ask the AI doctor
          </button>
        </div>

        <dl className="mx-auto mt-14 grid max-w-lg animate-fade-up grid-cols-3 gap-3 [animation-delay:400ms]">
          {[
            [String(fruits), "Juicy fruits"],
            [String(herbs), "Healing herbs"],
            ["Any", "Condition, via AI"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-2xl bg-white/60 p-4 ring-1 ring-leaf-900/5 backdrop-blur">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-3xl font-bold text-leaf-800">{n}</dd>
              <dd className="text-xs font-medium text-leaf-800/70">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
