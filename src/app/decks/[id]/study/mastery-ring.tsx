const R = 50;
const CIRC = 2 * Math.PI * R;

// A circular progress ring with the percent in the middle. The fill
// animates to a new value.
export function MasteryRing({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = CIRC * (1 - clamped / 100);

  return (
    <figure className="mx-auto w-full max-w-[160px] text-center">
      <svg viewBox="0 0 120 120" className="w-full" role="img">
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.2"
          strokeWidth="12"
        />
        <circle
          className="stat-ring"
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke="#1E9BD7"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
        />
        <text
          x="60"
          y="64"
          textAnchor="middle"
          className="fill-white text-[22px] font-bold"
        >
          {clamped}%
        </text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium text-white/80">
        Mastery
      </figcaption>
    </figure>
  );
}
