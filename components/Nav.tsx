"use client";

import { useEffect, useState } from "react";

export default function Nav({ basketCount, onOpenBasket }: { basketCount: number; onOpenBasket: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-3">
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled ? "bg-white/70 shadow-lg shadow-leaf-900/5 ring-1 ring-leaf-900/5 backdrop-blur-xl" : "bg-transparent"
        }`}
        aria-label="Main"
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-leaf-500 to-leaf-800 text-base shadow-md shadow-leaf-600/30">
            🌿
          </span>
          HerbWise
        </a>
        <div className="hidden items-center gap-1 text-sm font-medium sm:flex">
          {[
            ["#checker", "Checker"],
            ["#how", "How it works"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-lg px-3 py-1.5 text-leaf-800 transition-colors hover:bg-leaf-900/5">
              {label}
            </a>
          ))}
        </div>
        <button
          onClick={onOpenBasket}
          className="group relative flex items-center gap-2 rounded-xl bg-leaf-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-leaf-900/20 transition hover:-translate-y-0.5 hover:bg-leaf-800"
        >
          <span aria-hidden>🧺</span>
          <span>Today&apos;s basket</span>
          {basketCount > 0 && (
            <span
              key={basketCount}
              className="grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-turmeric-300 px-1.5 text-xs font-bold text-leaf-950"
            >
              {basketCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
