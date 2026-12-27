const STARS = Array.from({ length: 95 }, (_, i) => {
  // Deterministic pseudo-random distribution so SSR/renders never flicker or shift
  const x = ((i * 73.13 + 17) % 100).toFixed(2);
  const y = ((i * 41.79 + 11) % 100).toFixed(2);
  const size = i % 9 === 0 ? 2.2 : i % 3 === 0 ? 1.5 : 1.05;
  const color = i % 7 === 0 ? '#5eead4' : i % 5 === 0 ? '#7dd3fc' : '#e2e8f0';
  const twinkle = i % 4 === 0;
  const delay = `${((i * 0.43) % 5).toFixed(2)}s`;
  const duration = `${(2.8 + (i % 4) * 0.9).toFixed(1)}s`;
  const baseOpacity = i % 9 === 0 ? 0.85 : i % 3 === 0 ? 0.6 : 0.38;
  return { x, y, size, color, twinkle, delay, duration, baseOpacity };
});

export default function Starfield() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg className="w-full h-full" preserveAspectRatio="none">
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.size}
            fill={s.color}
            opacity={s.baseOpacity}
            className={s.twinkle ? 'star-twinkle' : undefined}
            style={
              s.twinkle
                ? { animationDelay: s.delay, animationDuration: s.duration }
                : undefined
            }
          />
        ))}
      </svg>
    </div>
  );
}
