"use client";

// Shows the position in the session and the current card's box.
export function ProgressBar({
  current,
  total,
  box,
}: {
  current: number;
  total: number;
  box: number;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <div>
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Card {current} of {total}
        </span>
        <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">
          Box {box}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-accent transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
