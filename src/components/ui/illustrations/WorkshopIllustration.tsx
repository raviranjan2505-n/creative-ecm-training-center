/** Workbench scene: ECU board, multimeter and key — used on About sections. */
export function WorkshopIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 340" className={className} role="img" aria-labelledby="workshop-illustration-title">
      <title id="workshop-illustration-title">
        A workshop bench with an ECU circuit board, a multimeter and a car key
      </title>
      <defs>
        <linearGradient id="ws-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b3f9a" />
          <stop offset="1" stopColor="#0c1f5c" />
        </linearGradient>
        <linearGradient id="ws-bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9b6" />
          <stop offset="1" stopColor="#e5bd8a" />
        </linearGradient>
      </defs>
      <rect width="480" height="340" fill="url(#ws-wall)" />
      {/* pegboard dots */}
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 16 }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={28 + c * 28} cy={28 + r * 20} r="1.6" fill="#fff" opacity="0.18" />
        ))
      )}
      {/* wall tools */}
      <g opacity="0.95">
        <rect x="40" y="40" width="10" height="70" rx="5" fill="#f6a623" />
        <rect x="64" y="40" width="10" height="56" rx="5" fill="#fff" opacity="0.85" />
        <rect x="88" y="40" width="10" height="84" rx="5" fill="#e8730c" />
        <circle cx="400" cy="70" r="28" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="5" />
        <circle cx="400" cy="70" r="6" fill="#e0262f" />
      </g>
      {/* bench */}
      <rect x="0" y="250" width="480" height="90" fill="url(#ws-bench)" />
      <rect x="0" y="250" width="480" height="8" fill="#c99a62" />
      {/* ECU board */}
      <g transform="translate(130 150)">
        <rect x="0" y="0" width="220" height="110" rx="10" fill="#0a1740" />
        <rect x="6" y="6" width="208" height="98" rx="7" fill="#14307f" />
        <g fill="none" stroke="#f6a623" strokeWidth="2" strokeLinecap="round" opacity="0.8">
          <path d="M16 30h40l12 12h24" />
          <path d="M16 80h50l14-14h20" />
          <path d="M204 28h-40l-12 14" />
          <path d="M204 82h-44l-12-12" />
        </g>
        <rect x="84" y="28" width="54" height="54" rx="5" fill="#0a1740" stroke="#f6a623" strokeWidth="2" />
        <text x="111" y="60" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="800" fill="#fff">
          ECM
        </text>
        <circle cx="111" cy="72" r="2.8" fill="#e0262f" />
        <rect x="20" y="52" width="16" height="9" rx="2" fill="#fff" opacity="0.85" />
        <rect x="176" y="52" width="16" height="9" rx="2" fill="#fff" opacity="0.85" />
      </g>
      {/* multimeter */}
      <g transform="translate(32 190)">
        <rect x="0" y="0" width="70" height="104" rx="10" fill="#f6a623" />
        <rect x="9" y="9" width="52" height="28" rx="4" fill="#dbe7ff" />
        <text x="35" y="29" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="700" fill="#0c1f5c">
          12.6
        </text>
        <circle cx="35" cy="68" r="17" fill="#14213d" />
        <path d="M35 68 L44 58" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="16" cy="94" r="4" fill="#e0262f" />
        <circle cx="54" cy="94" r="4" fill="#14213d" />
      </g>
      {/* key */}
      <g transform="translate(386 212) rotate(18)">
        <rect x="0" y="0" width="44" height="64" rx="14" fill="#fff" />
        <circle cx="22" cy="20" r="8" fill="#e0262f" />
        <rect x="14" y="36" width="16" height="6" rx="3" fill="#1b3f9a" />
        <rect x="19" y="62" width="6" height="40" rx="3" fill="#9fb0cf" />
        <rect x="25" y="82" width="8" height="5" fill="#9fb0cf" />
        <rect x="25" y="92" width="8" height="5" fill="#9fb0cf" />
      </g>
    </svg>
  );
}
