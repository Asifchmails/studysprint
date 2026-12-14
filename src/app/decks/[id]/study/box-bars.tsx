import type { BoxCounts } from "@/lib/stats";

const COLORS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "bg-red-500",
  2: "bg-orange-500",
  3: "bg-yellow-400",
  4: "bg-green-400",
  5: "bg-green-600",
};

const BOXES = [1, 2, 3, 4, 5] as const;

// Five horizontal bars, one per box. Each fill is count / total.
export function BoxBars({
  counts,
  total,
}: {
  counts: BoxCounts;
  total: number;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-white/80">Confidence by Box</h3>
      {BOXES.map((box) => {
        const count = counts[box];
        const percent = total > 0 ? (count / total) * 100 : 0;
        return (
          <div key={box} className="flex items-center gap-2">
            <span className="w-10 shrink-0 text-xs text-white/70">Box {box}</span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                className={`stat-bar h-full rounded-full ${COLORS[box]}`}
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="w-5 shrink-0 text-right text-xs text-white">
              {count}
            </span>
          </div>
        );
      })}
    </div>
  );
}
