/** Car + ECU + scanner artwork in the CETC brand colours (blue, orange, red). */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 520" className={className} role="img" aria-labelledby="hero-illustration-title">
      <title id="hero-illustration-title">
        A car connected to a diagnostic scanner and an engine control unit circuit board
      </title>
      <defs>
        <radialGradient id="hi-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e8730c" stopOpacity="0.18" />
          <stop offset="1" stopColor="#e8730c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hi-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a5fd6" />
          <stop offset="1" stopColor="#14307f" />
        </linearGradient>
        <linearGradient id="hi-ecu" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b3f9a" />
          <stop offset="1" stopColor="#0c1f5c" />
        </linearGradient>
        <linearGradient id="hi-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6a623" />
          <stop offset="1" stopColor="#e8730c" />
        </linearGradient>
      </defs>

      <circle cx="320" cy="260" r="250" fill="url(#hi-glow)" />
      <circle cx="320" cy="260" r="200" fill="none" stroke="#1b3f9a" strokeOpacity="0.12" strokeDasharray="3 7" />

      {/* ECU / circuit board (top right) */}
      <g transform="translate(332 36)">
        <rect x="0" y="0" width="250" height="150" rx="14" fill="url(#hi-ecu)" />
        {/* edge connector pins */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={14 + i * 16.5} y="-9" width="7" height="12" rx="1.5" fill="#f6a623" />
        ))}
        {/* traces */}
        <g fill="none" stroke="#f6a623" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round">
          <path d="M20 40h42l14 14h40" />
          <path d="M20 70h30l12 12h28" />
          <path d="M20 112h60l16-16h18" />
          <path d="M210 36h-30l-14 14" />
          <path d="M230 78h-40l-12 12h-26" />
          <path d="M230 120h-70l-14-14" />
        </g>
        {/* main chip */}
        <rect x="92" y="38" width="66" height="66" rx="6" fill="#0a1740" stroke="#f6a623" strokeWidth="2" />
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i} fill="#f6a623">
            <rect x={100 + i * 12} y="30" width="5" height="8" rx="1" />
            <rect x={100 + i * 12} y="104" width="5" height="8" rx="1" />
            <rect x="84" y={46 + i * 12} width="8" height="5" rx="1" />
            <rect x="158" y={46 + i * 12} width="8" height="5" rx="1" />
          </g>
        ))}
        <text x="125" y="76" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="800" fill="#fff">
          ECU
        </text>
        <circle cx="125" cy="88" r="3" fill="#e0262f" />
        {/* small components */}
        <rect x="26" y="126" width="16" height="9" rx="2" fill="#fff" opacity="0.85" />
        <rect x="50" y="126" width="16" height="9" rx="2" fill="#fff" opacity="0.85" />
        <rect x="196" y="22" width="22" height="14" rx="2" fill="#fff" opacity="0.85" />
        <circle cx="226" cy="132" r="7" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />
      </g>

      {/* wire from ECU to car */}
      <path d="M392 190 C 392 250, 330 240, 300 290" fill="none" stroke="#e8730c" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx="392" cy="190" r="5" fill="#e0262f" />

      {/* car */}
      <g transform="translate(24 218)">
        <ellipse cx="270" cy="212" rx="250" ry="12" fill="#14213d" opacity="0.1" />
        <path
          d="M18 170 L18 138 Q18 118 40 114 L112 100 L160 52 Q176 36 204 36 L332 36 Q362 36 382 58 L426 106 L492 116 Q522 122 522 150 L522 170 Q522 182 508 182 L28 182 Q18 182 18 170Z"
          fill="url(#hi-body)"
        />
        {/* windows */}
        <path d="M150 100 L184 62 Q192 54 206 54 L262 54 L262 100Z" fill="#dbe7ff" />
        <path d="M274 54 L330 54 Q346 54 358 68 L394 100 L274 100Z" fill="#dbe7ff" />
        <path d="M262 54h12v46h-12z" fill="#14307f" />
        {/* accent line, handle, lights */}
        <path d="M40 126 L488 134" stroke="url(#hi-orange)" strokeWidth="4" strokeLinecap="round" />
        <rect x="290" y="108" width="26" height="5" rx="2.5" fill="#fff" opacity="0.8" />
        <path d="M508 138 L522 146 L522 156 L506 154Z" fill="#f6a623" />
        <rect x="18" y="140" width="14" height="14" rx="3" fill="#e0262f" />
        {/* wheels */}
        {[120, 420].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="180" r="44" fill="#fff" />
            <circle cx={cx} cy="180" r="38" fill="#0c1f5c" />
            <circle cx={cx} cy="180" r="20" fill="#dbe7ff" />
            <circle cx={cx} cy="180" r="6" fill="#e8730c" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line
                key={a}
                x1={cx}
                y1="180"
                x2={cx + 18 * Math.cos((a * Math.PI) / 180)}
                y2={180 + 18 * Math.sin((a * Math.PI) / 180)}
                stroke="#1b3f9a"
                strokeWidth="3"
              />
            ))}
          </g>
        ))}
      </g>

      {/* scanner tablet (bottom left) */}
      <g transform="translate(18 352)">
        <rect x="0" y="0" width="190" height="124" rx="14" fill="#14213d" />
        <rect x="9" y="9" width="172" height="106" rx="8" fill="#fff" />
        <rect x="9" y="9" width="172" height="22" rx="8" fill="#1b3f9a" />
        <circle cx="24" cy="20" r="3.5" fill="#e0262f" />
        <circle cx="36" cy="20" r="3.5" fill="#f6a623" />
        <rect x="120" y="16" width="50" height="8" rx="4" fill="#fff" opacity="0.7" />
        <path
          d="M20 96 L42 76 L58 86 L82 54 L102 74 L124 46 L146 70 L168 58"
          fill="none"
          stroke="#e8730c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="20" y="40" width="46" height="6" rx="3" fill="#cfd8ea" />
        <rect x="74" y="40" width="30" height="6" rx="3" fill="#cfd8ea" />
      </g>
      <path d="M208 414 C 262 414, 262 352, 300 340" fill="none" stroke="#e8730c" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx="300" cy="340" r="5" fill="#e8730c" />

      {/* wrench */}
      <g transform="translate(470 360) rotate(-35)">
        <rect x="0" y="22" width="150" height="16" rx="8" fill="#e8730c" />
        <path d="M-4 30 a26 26 0 1 1 30 -24 l-12 14 l-14 4z" fill="#e8730c" />
        <circle cx="10" cy="12" r="9" fill="#fff" />
      </g>
    </svg>
  );
}
