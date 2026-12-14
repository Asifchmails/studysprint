import type { DotStatus } from "@/lib/round";

const STYLES: Record<DotStatus, string> = {
  pending: "bg-white/20",
  current: "bg-white ring-2 ring-white/60 shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]",
  right: "bg-green-500",
  wrong: "bg-red-500",
};

// One dot per card in the round, stacked vertically.
export function CardDots({ statuses }: { statuses: DotStatus[] }) {
  return (
    <ul className="flex flex-col items-center gap-2">
      {statuses.map((status, i) => (
        <li
          key={i}
          aria-label={`Card ${i + 1}: ${status}`}
          className={`h-4 w-4 rounded-full ${STYLES[status]}`}
        />
      ))}
    </ul>
  );
}
