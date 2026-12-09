/**
 * The one world the whole site lives in. A single hand-drawn desert whose
 * colors come from the mode tokens: dusk by day, starlit at night, and a
 * pixel redraw in play mode. Pure SVG, no animation, ~3 KB.
 */
const stars = [
  [80, 30, 1.5], [180, 70, 1], [260, 12, 1], [340, 64, 1], [420, 40, 2], [520, 22, 1],
  [610, 18, 1], [690, 58, 1.5], [760, 44, 1.5], [880, 16, 1], [1080, 60, 1], [1150, 24, 2]
];

export default function DesertScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
      <svg
        className="scene-smooth block h-auto w-full"
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ stroke: "rgb(var(--line-strong) / 0.9)" }}
      >
        <g className="scene-stars" style={{ fill: "rgb(var(--ink))", stroke: "none" }}>
          {stars.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
        <circle cx="1000" cy="120" r="70" style={{ fill: "rgb(var(--sun))" }} />
        <path d="M940 105h46M1080 110h56M955 135h36M1100 140h36" style={{ stroke: "rgb(var(--signal-mark))" }} className="only-day" />
        <path
          d="M0 150 L130 150 L160 115 L300 115 L330 145 L560 145 L600 105 L740 105 L780 148 L1200 148 L1200 200 L0 200Z"
          style={{ fill: "rgb(var(--mesa-1))" }}
        />
        <path d="M520 140 L556 106 M590 140 L618 108 M170 145 L196 118" style={{ stroke: "rgb(var(--mesa-2))" }} />
        <path
          d="M640 175 L760 175 L790 142 L1060 142 L1100 172 L1200 172 L1200 200 L640 200Z"
          style={{ fill: "rgb(var(--mesa-2))" }}
        />
        <path d="M0 188 Q300 172 600 186 T1200 182 L1200 200 L0 200Z" style={{ fill: "rgb(var(--ground))" }} />
        <g className="scene-grid" style={{ stroke: "rgb(95 227 200 / 0.45)" }} strokeWidth="1">
          {[0, 300, 900, 1200].map((x) => (
            <line key={x} x1={x} y1="200" x2="600" y2="160" />
          ))}
          <line x1="0" y1="191" x2="1200" y2="191" />
        </g>
        <g transform="translate(220 128)" style={{ fill: "rgb(var(--cactus))" }}>
          <path d="M8 50 V8 Q8 0 14 0 Q20 0 20 8 V50Z" />
          <path d="M20 26 H27 V14 Q27 9 31 9 Q35 9 35 14 V24 Q35 32 27 32 H20" />
        </g>
        <g transform="translate(1130 150) scale(.6)" style={{ fill: "rgb(var(--cactus))" }}>
          <path d="M8 50 V8 Q8 0 14 0 Q20 0 20 8 V50Z" />
          <path d="M8 30 H2 Q-4 30 -4 24 V14 Q-4 10 0 10 Q4 10 4 14 V22 H8" />
        </g>
        <path d="M380 60q10-8 20 0q10-8 20 0M430 44q7-6 14 0q7-6 14 0" className="only-day" strokeWidth="1.8" />
      </svg>

      <svg
        className="scene-pixel block h-auto w-full"
        viewBox="0 0 240 40"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        <rect x="192" y="8" width="16" height="16" fill="#F28C28" />
        <rect x="188" y="12" width="24" height="8" fill="#F28C28" />
        <path d="M0 26h20v-6h4v-4h28v4h4v6h40v-8h4v-6h24v6h4v8h112v14H0z" fill="#D9653B" />
        <path d="M120 34h20v-6h40v6h60v6H120z" fill="#A8432A" />
        <rect x="44" y="12" width="3" height="14" fill="#4AA238" />
        <rect x="40" y="16" width="3" height="6" fill="#4AA238" />
        <rect x="47" y="14" width="3" height="5" fill="#4AA238" />
        <rect x="0" y="38" width="240" height="2" fill="#3B1C0E" />
      </svg>
    </div>
  );
}
