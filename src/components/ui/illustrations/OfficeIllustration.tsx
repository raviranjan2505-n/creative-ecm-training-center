export function OfficeIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 340" className={className} role="img" aria-labelledby="office-illustration-title">
      <title id="office-illustration-title">Illustration of the Raybits Technology team workspace</title>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2f63" />
          <stop offset="1" stopColor="#061A36" />
        </linearGradient>
        <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7dde6" />
          <stop offset="1" stopColor="#b7c1d1" />
        </linearGradient>
      </defs>
      <rect width="480" height="340" fill="url(#wall)" />
      {[40, 130, 220, 310, 400].map((x, i) => (
        <rect key={i} x={x} y="30" width="34" height="150" rx="2" fill="#13366e" opacity={0.6 - i * 0.05} />
      ))}
      <rect x="0" y="255" width="480" height="85" fill="url(#desk)" />
      <rect x="150" y="205" width="180" height="60" rx="6" fill="#0B2A5B" />
      <rect x="160" y="215" width="160" height="38" rx="3" fill="#dff0ff" />
      <rect x="205" y="130" width="70" height="70" rx="35" fill="#FF7A00" opacity="0.9" />
      <path
        d="M240 145 L240 175 M225 160 L255 160"
        stroke="#061A36"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="60" y="230" width="30" height="30" rx="4" fill="#FFB000" />
      <rect x="390" y="235" width="26" height="26" rx="13" fill="#FF7A00" />
    </svg>
  );
}
