import { ITEMS } from "@/lib/data";

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div aria-hidden className="relative -rotate-1 border-y border-leaf-900/10 bg-leaf-900 py-4 text-cream-50">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {row.map((item, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap font-display text-xl font-semibold">
              <span className="text-2xl">{item.emoji}</span>
              {item.name}
              <span className="text-turmeric-300">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
