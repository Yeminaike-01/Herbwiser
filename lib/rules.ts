import { Flag, Item, Level } from "./data";

export interface Verdict {
  level: Level;
  notes: { flag: Flag; level: Level; note: string }[];
}

const ORDER: Record<Level, number> = { ok: 0, ask: 1, avoid: 2 };

export function evaluate(item: Item, flags: Flag[]): Verdict {
  const notes = flags.flatMap((flag) => {
    const rule = item.rules[flag];
    return rule ? [{ flag, level: rule.level, note: rule.note }] : [];
  });
  const level = notes.reduce<Level>((worst, n) => (ORDER[n.level] > ORDER[worst] ? n.level : worst), "ok");
  return { level, notes };
}

export const LEVEL_COPY: Record<
  Level,
  { label: string; short: string; icon: string; badge: string; panel: string; dot: string; bar: string }
> = {
  ok: {
    label: "Fine in the usual amount", short: "Enjoy", icon: "✓",
    badge: "bg-leaf-100 text-leaf-800", panel: "border-leaf-600", dot: "bg-leaf-500", bar: "bg-leaf-500",
  },
  ask: {
    label: "Ask your doctor first", short: "Ask first", icon: "?",
    badge: "bg-turmeric-100 text-turmeric-600", panel: "border-turmeric-600", dot: "bg-turmeric-400", bar: "bg-turmeric-400",
  },
  avoid: {
    label: "Best avoided", short: "Avoid", icon: "✕",
    badge: "bg-zobo-100 text-zobo-600", panel: "border-zobo-600", dot: "bg-zobo-500", bar: "bg-zobo-500",
  },
};
