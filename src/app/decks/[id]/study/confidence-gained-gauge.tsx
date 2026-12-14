// The sidebar's -50 to 50 "Confidence Gained" gauge. SVG only. The
// needle turns from -90deg (-50) to +90deg (50) and animates on change.
export function ConfidenceGainedGauge({ value }: { value: number }) {
  const clamped = Math.max(-50, Math.min(50, value));
  const angle = (clamped / 50) * 90;
  const shown = clamped > 0 ? `+${clamped}` : String(clamped);

  return (
    <figure className="mx-auto w-full max-w-[220px] text-center">
      <svg viewBox="0 0 220 140" className="w-full" role="img">
        <defs>
          <linearGradient id="gainArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B1E8F" />
            <stop offset="100%" stopColor="#1E9BD7" />
          </linearGradient>
        </defs>
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="url(#gainArc)"
          strokeWidth="16"
          strokeLinecap="round"
        />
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
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <circle cx="110" cy="110" r="7" fill="#ffffff" />
        <text
          x="110"
          y="98"
          textAnchor="middle"
          className="fill-white text-[26px] font-bold"
        >
          {shown}
        </text>
        <text x="20" y="132" textAnchor="middle" className="fill-white/70 text-[12px]">
          -50
        </text>
        <text x="200" y="132" textAnchor="middle" className="fill-white/70 text-[12px]">
          50
        </text>
      </svg>
      <figcaption className="mt-1 text-sm font-medium text-white/80">
        Confidence Gained
      </figcaption>
    </figure>
  );
}
