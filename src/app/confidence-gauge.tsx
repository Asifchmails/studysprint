// A semicircle gauge that shows a 0-100 confidence score. SVG only, no
// chart library. The needle turns from -90deg (0) to +90deg (100).
export function ConfidenceGauge({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const angle = (clamped / 100) * 180 - 90;

  return (
    <figure className="mx-auto w-full max-w-[220px] text-center">
      <svg viewBox="0 0 220 140" className="w-full" role="img">
        <defs>
          <linearGradient id="gaugeArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B1E8F" />
            <stop offset="100%" stopColor="#1E9BD7" />
          </linearGradient>
        </defs>

        {/* The coloured arc, left (0) to right (100). */}
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="url(#gaugeArc)"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* The needle, pivoting from the centre bottom. */}
        <g
          className="gauge-needle"
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: "110px 110px",
            transformBox: "view-box",
          }}
        >
          <line
            x1="110"
            y1="110"
            x2="110"
            y2="40"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <circle cx="110" cy="110" r="7" fill="#0f172a" />

        {/* The score in the middle and the labels under the arc ends. */}
        <text
          x="110"
          y="98"
          textAnchor="middle"
          className="fill-slate-900 text-[28px] font-bold"
        >
          {clamped}
        </text>
        <text x="20" y="132" textAnchor="middle" className="fill-slate-500 text-[12px]">
          0
        </text>
        <text x="200" y="132" textAnchor="middle" className="fill-slate-500 text-[12px]">
          100
        </text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium text-slate-600">
        Confidence
      </figcaption>
    </figure>
  );
}
