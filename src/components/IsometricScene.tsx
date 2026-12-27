export default function IsometricScene() {
  // Animated code lines positioned in isometric left-screen local coords (skewY(-28.5deg))
  const codeLines = [
    { y: 0, w: 62, color: '#2dd4bf', delay: '0s' },
    { y: 12, w: 96, color: '#38bdf8', delay: '0.25s' },
    { y: 24, w: 48, color: '#94a3b8', delay: '0.5s' },
    { y: 36, w: 84, color: '#2dd4bf', delay: '0.75s' },
    { y: 48, w: 72, color: '#67e8f9', delay: '1.0s' },
    { y: 60, w: 104, color: '#38bdf8', delay: '1.25s' },
    { y: 72, w: 58, color: '#fbbf24', delay: '1.5s' },
    { y: 84, w: 88, color: '#2dd4bf', delay: '1.75s' },
    { y: 96, w: 42, color: '#94a3b8', delay: '2.0s' },
    { y: 108, w: 76, color: '#38bdf8', delay: '2.25s' },
  ];

  // Animated bars on right analytics panel (skewY(28.8deg))
  const chartBars = [
    { x: 0, h: 22, color: '#38bdf8', delay: '0s' },
    { x: 9.5, h: 34, color: '#2dd4bf', delay: '0.35s' },
    { x: 19, h: 26, color: '#38bdf8', delay: '0.7s' },
    { x: 28.5, h: 38, color: '#fbbf24', delay: '1.05s' },
    { x: 38, h: 42, color: '#2dd4bf', delay: '1.4s' },
  ];

  return (
    <div className="relative w-full aspect-square animate-float select-none">
      {/* Base personalized isometric artwork */}
      <img
        src="/breno-isometric.webp"
        alt="Ilustração isométrica animada de Breno Tabosa digitando código e analisando dados"
        width={800}
        height={800}
        className="w-full h-full object-contain mask-radial-fade block"
      />

      {/* Precision SVG animation overlay mapped to 800x800 image coordinates */}
      <svg
        viewBox="0 0 800 800"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="screenGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="codeMaskBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#152236" />
            <stop offset="100%" stopColor="#0f1929" />
          </linearGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. LEFT PANEL: Live typing colored code lines in isometric perspective */}
        <g transform="translate(174, 218) skewY(-28.5)">
          {/* Clean dark canvas over static code lines */}
          <rect x="-4" y="-6" width="136" height="128" rx="4" fill="url(#codeMaskBg)" opacity="0.96" />

          {codeLines.map((line, idx) => (
            <g key={idx} transform={`translate(4, ${line.y})`}>
              <rect
                x="0"
                y="0"
                width={line.w}
                height="5.5"
                rx="2.75"
                fill={line.color}
                className="iso-code-line"
                style={{ animationDelay: line.delay }}
              />
              {/* Secondary token on wider lines */}
              {line.w > 60 && (
                <rect
                  x={line.w + 6}
                  y="0"
                  width="18"
                  height="5.5"
                  rx="2.75"
                  fill={idx % 2 === 0 ? '#e2e8f0' : '#fbbf24'}
                  opacity="0.85"
                  className="iso-code-line"
                  style={{ animationDelay: `${parseFloat(line.delay) + 0.15}s` }}
                />
              )}
            </g>
          ))}

          {/* Active blinking typing cursor moving down the code */}
          <rect
            x="4"
            y="0"
            width="4"
            height="8"
            rx="1"
            fill="#2dd4bf"
            filter="url(#softGlow)"
            className="iso-code-cursor"
          />
        </g>

        {/* Subtle pulse on </> floating badge */}
        <g transform="translate(324, 152) skewY(-28.5)" className="iso-badge-pulse">
          <rect
            x="0"
            y="0"
            width="48"
            height="42"
            rx="7"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2"
            filter="url(#softGlow)"
          />
        </g>

        {/* 2. RIGHT PANEL: Rising animated bar chart + live drawing trend line */}
        <g transform="translate(544, 154) skewY(28.8)">
          {/* Clean backdrop over static bars */}
          <rect x="-2" y="0" width="52" height="44" rx="2" fill="#132135" opacity="0.95" />
          {chartBars.map((bar, idx) => (
            <rect
              key={idx}
              x={bar.x}
              y={42 - bar.h}
              width="6.5"
              height={bar.h}
              rx="1.5"
              fill={bar.color}
              className="iso-bar-rise"
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'bottom center',
                animationDelay: bar.delay,
              }}
            />
          ))}
        </g>

        {/* Animated trend lines & glowing data nodes on right panel */}
        <g filter="url(#softGlow)">
          <polyline
            points="540,244 564,232 584,257 606,238 628,267 654,245"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="iso-trend-line"
          />
          <polyline
            points="540,252 564,245 584,268 606,253 628,278 654,262"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="iso-trend-line-alt"
          />
          {/* Pulsing peak nodes */}
          <circle cx="564" cy="232" r="3.5" fill="#fbbf24" className="iso-node-pulse" />
          <circle cx="606" cy="238" r="3.5" fill="#fbbf24" className="iso-node-pulse" style={{ animationDelay: '0.6s' }} />
          <circle cx="654" cy="245" r="4" fill="#2dd4bf" className="iso-node-pulse" style={{ animationDelay: '1.2s' }} />
        </g>

        {/* 3. TYPING LIFE: Laptop screen reflection + alternating keystroke highlights */}
        <polygon
          points="296,348 390,418 354,312"
          fill="url(#screenGlow)"
          className="iso-screen-flicker"
        />

        {/* Rhythmic keystroke glow pulses under left & right hands */}
        <g filter="url(#softGlow)">
          <ellipse cx="366" cy="396" rx="11" ry="6" fill="#2dd4bf" className="iso-key-left" />
          <ellipse cx="395" cy="415" rx="12" ry="6.5" fill="#38bdf8" className="iso-key-right" />
          <ellipse cx="381" cy="406" rx="9" ry="5" fill="#67e8f9" className="iso-key-mid" />
        </g>

        {/* Subtle data sparks rising from laptop toward code & charts */}
        <circle cx="330" cy="340" r="2.5" fill="#2dd4bf" className="iso-spark-1" />
        <circle cx="485" cy="310" r="2.5" fill="#fbbf24" className="iso-spark-2" />
        <circle cx="355" cy="320" r="2" fill="#38bdf8" className="iso-spark-3" />

        {/* Subtle coffee steam rising from mug */}
        <path
          d="M490,416 Q486,406 492,396"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="iso-steam"
        />
        <path
          d="M498,414 Q502,404 496,393"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="iso-steam"
          style={{ animationDelay: '1.1s' }}
        />
      </svg>
    </div>
  );
}
