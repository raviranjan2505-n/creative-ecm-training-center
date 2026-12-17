export function WorldRoutes({ className }: { className?: string }) {
  const dots: [number, number][] = [];
  for (let y = 20; y < 220; y += 14) {
    for (let x = 10; x < 420; x += 14) {
      const inLand =
        (x > 30 && x < 150 && y > 40 && y < 160) ||
        (x > 170 && x < 260 && y > 30 && y < 100) ||
        (x > 190 && x < 280 && y > 110 && y < 210) ||
        (x > 290 && x < 410 && y > 50 && y < 150);
      if (inLand && (x * 7 + y * 13) % 5 !== 0) dots.push([x, y]);
    }
  }

  const routes: [number, number][] = [
    [95, 95],
    [225, 60],
    [235, 150],
    [345, 90],
  ];
  const origin: [number, number] = [95, 95];

  return (
    <svg viewBox="0 0 430 230" className={className} role="img" aria-labelledby="world-routes-title">
      <title id="world-routes-title">Map showing Raybits Technology delivery routes from India to global clients</title>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#0B2A5B" opacity="0.28" />
      ))}
      {routes.map(([x, y], i) => (
        <path
          key={i}
          d={`M ${origin[0]} ${origin[1]} Q ${(origin[0] + x) / 2} ${Math.min(origin[1], y) - 30} ${x} ${y}`}
          fill="none"
          stroke="#FF7A00"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
      ))}
      {routes.map(([x, y], i) => (
        <circle key={`n-${i}`} cx={x} cy={y} r="4" fill="#FF7A00" />
      ))}
      <circle cx={origin[0]} cy={origin[1]} r="5.5" fill="#0B2A5B" stroke="#FFB000" strokeWidth="2" />
    </svg>
  );
}
