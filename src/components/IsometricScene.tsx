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
    { x: 0, h: 22, minH: 6, color: '#38bdf8', delay: '0s' },
    { x: 9.5, h: 34, minH: 9, color: '#2dd4bf', delay: '0.35s' },
    { x: 19, h: 26, minH: 7, color: '#38bdf8', delay: '0.7s' },
    { x: 28.5, h: 38, minH: 10, color: '#fbbf24', delay: '1.05s' },
    { x: 38, h: 42, minH: 11, color: '#2dd4bf', delay: '1.4s' },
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

      {/* iOS Safari + Android + Desktop native SVG animation overlay (viewBox 800x800) */}
      <svg
        viewBox="0 0 800 800"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="screenGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="codeMaskBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#152236" />
            <stop offset="100%" stopColor="#0f1929" />
          </linearGradient>
        </defs>

        {/* 1. LEFT PANEL: Live typing colored code lines (SMIL width animate — 100% iOS Safari compatible) */}
        <g transform="translate(174, 218) skewY(-28.5)">
          <rect x="-4" y="-6" width="136" height="128" rx="4" fill="url(#codeMaskBg)" opacity="0.96" />

          {codeLines.map((line, idx) => (
            <g key={idx} transform={`translate(4, ${line.y})`}>
              <rect x="0" y="0" width={line.w} height="5.5" rx="2.75" fill={line.color}>
                <animate
                  attributeName="width"
                  values={`6;${line.w};${line.w};6`}
                  keyTimes="0;0.35;0.82;1"
                  dur="3.6s"
                  begin={line.delay}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.35;1;1;0.35"
                  keyTimes="0;0.35;0.82;1"
                  dur="3.6s"
                  begin={line.delay}
                  repeatCount="indefinite"
                />
              </rect>
              {line.w > 60 && (
                <rect
                  x={line.w + 6}
                  y="0"
                  width="18"
                  height="5.5"
                  rx="2.75"
                  fill={idx % 2 === 0 ? '#e2e8f0' : '#fbbf24'}
                >
                  <animate
                    attributeName="opacity"
                    values="0;0;0.9;0.9;0"
                    keyTimes="0;0.32;0.42;0.82;1"
                    dur="3.6s"
                    begin={line.delay}
                    repeatCount="indefinite"
                  />
                </rect>
              )}
            </g>
          ))}

          {/* Active blinking typing cursor moving down lines */}
          <rect x="70" y="0" width="4.5" height="8" rx="1" fill="#2dd4bf">
            <animate
              attributeName="x"
              values="70;106;94;114;98;70"
              dur="3.6s"
              calcMode="discrete"
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values="0;12;36;60;84;0"
              dur="3.6s"
              calcMode="discrete"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="1;0.2;1"
              dur="0.6s"
              repeatCount="indefinite"
            />
          </rect>
        </g>

        {/* Subtle pulse on </> floating badge */}
        <g transform="translate(324, 152) skewY(-28.5)">
          <rect
            x="0"
            y="0"
            width="48"
            height="42"
            rx="7"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2"
          >
            <animate attributeName="opacity" values="0.2;0.9;0.2" dur="3s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* 2. RIGHT PANEL: Rising animated bar chart (SMIL height & y animate — iOS Safari safe) */}
        <g transform="translate(544, 154) skewY(28.8)">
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
            >
              <animate
                attributeName="height"
                values={`${bar.minH};${bar.h};${bar.h};${bar.minH}`}
                keyTimes="0;0.45;0.75;1"
                dur="2.8s"
                begin={bar.delay}
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values={`${42 - bar.minH};${42 - bar.h};${42 - bar.h};${42 - bar.minH}`}
                keyTimes="0;0.45;0.75;1"
                dur="2.8s"
                begin={bar.delay}
                repeatCount="indefinite"
              />
            </rect>
          ))}
        </g>

        {/* Animated trend lines & pulsing peak nodes */}
        <g>
          <polyline
            points="540,244 564,232 584,257 606,238 628,267 654,245"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="180"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="180;0;0;-180"
              keyTimes="0;0.45;0.85;1"
              dur="3.6s"
              repeatCount="indefinite"
            />
          </polyline>
          <polyline
            points="540,252 564,245 584,268 606,253 628,278 654,262"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="180"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="180;0;0;-180"
              keyTimes="0;0.45;0.85;1"
              dur="3.6s"
              begin="0.45s"
              repeatCount="indefinite"
            />
          </polyline>

          <circle cx="564" cy="232" r="3.5" fill="#fbbf24">
            <animate attributeName="r" values="2.5;4.5;2.5" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="606" cy="238" r="3.5" fill="#fbbf24">
            <animate attributeName="r" values="2.5;4.5;2.5" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="654" cy="245" r="4" fill="#2dd4bf">
            <animate attributeName="r" values="2.8;5;2.8" dur="2.2s" begin="1.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" begin="1.2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* 3. TYPING LIFE: Laptop screen reflection + rhythmic keystroke glow */}
        <polygon points="296,348 390,418 354,312" fill="url(#screenGlow)">
          <animate attributeName="opacity" values="0.35;0.78;0.35" dur="1.4s" repeatCount="indefinite" />
        </polygon>

        <ellipse cx="366" cy="396" rx="11" ry="6" fill="#2dd4bf">
          <animate attributeName="opacity" values="0.08;0.55;0.08" dur="0.34s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="395" cy="415" rx="12" ry="6.5" fill="#38bdf8">
          <animate attributeName="opacity" values="0.08;0.55;0.08" dur="0.34s" begin="0.17s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="381" cy="406" rx="9" ry="5" fill="#67e8f9">
          <animate attributeName="opacity" values="0.08;0.5;0.08" dur="0.51s" begin="0.08s" repeatCount="indefinite" />
        </ellipse>

        {/* Data sparks rising from laptop */}
        <circle cx="330" cy="340" r="2.6" fill="#2dd4bf">
          <animate attributeName="cy" values="352;304" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="cx" values="334;316" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="485" cy="310" r="2.6" fill="#fbbf24">
          <animate attributeName="cy" values="326;278" dur="3.1s" begin="0.9s" repeatCount="indefinite" />
          <animate attributeName="cx" values="482;502" dur="3.1s" begin="0.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0" dur="3.1s" begin="0.9s" repeatCount="indefinite" />
        </circle>

        {/* Coffee steam */}
        <path
          d="M490,416 Q486,406 492,396"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <animateTransform attributeName="transform" type="translate" values="0,4; 0,-12" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.48;0" dur="2.6s" repeatCount="indefinite" />
        </path>
        <path
          d="M498,414 Q502,404 496,393"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <animateTransform attributeName="transform" type="translate" values="0,4; 0,-12" dur="2.6s" begin="1.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.45;0" dur="2.6s" begin="1.1s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}
