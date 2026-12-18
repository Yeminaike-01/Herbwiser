import { Level } from "@/lib/data";
import { LEVEL_COPY } from "@/lib/rules";

export default function SummaryBar({ counts, total, hasProfile }: { counts: Record<Level, number>; total: number; hasProfile: boolean }) {
  const levels: Level[] = ["ok", "ask", "avoid"];
  return (
    <div className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-leaf-900/5 backdrop-blur" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-leaf-800">
          {hasProfile ? "For your profile:" : "For a healthy adult:"}{" "}
          {levels.map((l, i) => (
            <span key={l}>
              <strong className="font-display">{counts[l]}</strong> {LEVEL_COPY[l].short.toLowerCase()}
              {i < 2 ? " · " : ""}
            </span>
          ))}
        </p>
        <div className="flex gap-3 text-xs text-leaf-800/70">
          {levels.map((l) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${LEVEL_COPY[l].dot}`} /> {LEVEL_COPY[l].short}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-leaf-900/5">
        {levels.map((l) => (
          <div
            key={l}
            className={`${LEVEL_COPY[l].bar} transition-all duration-700 ease-out`}
            style={{ width: total ? `${(counts[l] / total) * 100}%` : 0 }}
          />
        ))}
      </div>
    </div>
  );
}
