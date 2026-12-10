import type { ServiceGlyph as GlyphId } from "@/lib/services";

/**
 * Custom abstract glyphs for each service. They respond to the parent
 * card's hover state through `group-hover` classes.
 */
const t = "transition-transform duration-700 ease-out-expo";
const fb = { transformBox: "fill-box" as const, transformOrigin: "center" };

export function ServiceGlyph({ id, className = "" }: { id: GlyphId; className?: string }) {
  const common = {
    viewBox: "0 0 200 140",
    fill: "none",
    className: `h-full w-full ${className}`,
    "aria-hidden": true,
  } as const;

  switch (id) {
    case "software":
      return (
        <svg {...common}>
          {[2, 1, 0].map((i) => (
            <path
              key={i}
              d={`M100 ${24 + i * 18} L160 ${50 + i * 18} L100 ${76 + i * 18} L40 ${50 + i * 18} Z`}
              className={`${t} ${i === 0 ? "group-hover:-translate-y-3" : i === 2 ? "group-hover:translate-y-3" : ""}`}
              stroke={i === 0 ? "#A5B4FC" : "rgba(242,241,248,0.28)"}
              fill={i === 0 ? "rgba(118,87,246,0.22)" : "rgba(23,26,41,0.85)"}
              strokeWidth="1.2"
            />
          ))}
          <circle cx="100" cy="50" r="3" fill="#F2F1F8" className={`${t} group-hover:-translate-y-3`} />
        </svg>
      );
    case "web":
      return (
        <svg {...common}>
          <rect x="30" y="20" width="140" height="100" rx="8" stroke="rgba(242,241,248,0.28)" strokeWidth="1.2" />
          <line x1="30" y1="36" x2="170" y2="36" stroke="rgba(242,241,248,0.18)" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={40 + i * 8} cy="28" r="2" fill="rgba(242,241,248,0.35)" />
          ))}
          <rect x="42" y="46" width="56" height="34" rx="4" fill="rgba(118,87,246,0.22)" stroke="#7657F6" strokeWidth="1"
            className={`${t} group-hover:translate-x-[60px]`} />
          <rect x="106" y="46" width="52" height="8" rx="2" fill="rgba(242,241,248,0.14)"
            className={`${t} group-hover:-translate-x-[64px]`} />
          <rect x="106" y="60" width="38" height="8" rx="2" fill="rgba(242,241,248,0.1)"
            className={`${t} delay-75 group-hover:-translate-x-[64px]`} />
          <rect x="42" y="90" width="116" height="20" rx="4" stroke="rgba(165,180,252,0.4)" strokeDasharray="3 3" />
        </svg>
      );
    case "mobile":
      return (
        <svg {...common}>
          <g className={`${t} group-hover:rotate-[30deg]`} style={fb}>
            <ellipse cx="100" cy="70" rx="74" ry="22" stroke="rgba(165,180,252,0.45)" strokeDasharray="2 4" transform="rotate(-18 100 70)" />
          </g>
          <rect x="76" y="16" width="48" height="108" rx="12" fill="rgba(23,26,41,0.85)" stroke="rgba(242,241,248,0.4)" strokeWidth="1.2" />
          <rect x="92" y="22" width="16" height="4" rx="2" fill="rgba(242,241,248,0.25)" />
          <circle cx="100" cy="66" r="14" stroke="#7657F6" strokeWidth="3" strokeDasharray="60 100"
            className={`${t} group-hover:rotate-[200deg]`} style={fb} />
          <rect x="86" y="94" width="28" height="4" rx="2" fill="rgba(242,241,248,0.2)" />
          <rect x="90" y="102" width="20" height="4" rx="2" fill="rgba(242,241,248,0.12)" />
          <circle cx="166" cy="47" r="4" fill="#A5B4FC" className={`${t} group-hover:-translate-x-[130px] group-hover:translate-y-[46px]`} />
        </svg>
      );
    case "ai": {
      const nodes: [number, number][] = [
        [30, 70], [62, 32], [64, 104], [100, 56], [100, 92], [138, 30], [140, 78], [172, 56], [172, 108],
      ];
      const edges = [[0,1],[0,2],[1,3],[2,4],[3,4],[3,5],[3,6],[4,6],[5,7],[6,7],[6,8],[1,5],[2,8]];
      return (
        <svg {...common}>
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
              stroke="rgba(165,180,252,0.25)" strokeWidth="1"
              className="transition-[stroke] duration-700 group-hover:stroke-[#A5B4FC]" />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 3.5}
              fill={i === 3 ? "#7657F6" : "#171A29"}
              stroke={i === 3 ? "#A5B4FC" : "rgba(242,241,248,0.6)"} strokeWidth="1.2"
              className={`${t} group-hover:scale-125`} style={{ ...fb, transitionDelay: `${i * 40}ms` }} />
          ))}
          <circle cx="100" cy="56" r="16" stroke="#7657F6" strokeOpacity="0.5"
            className="origin-center scale-50 opacity-0 transition-all duration-1000 group-hover:scale-100 group-hover:opacity-100" style={fb} />
        </svg>
      );
    }
    case "saas":
      return (
        <svg {...common}>
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const lit = [1, 4, 6, 9, 11].includes(i);
            return (
              <rect key={i} x={44 + col * 30} y={22 + row * 34} width="24" height="28" rx="5"
                fill={lit ? "rgba(118,87,246,0.28)" : "rgba(23,26,41,0.7)"}
                stroke={lit ? "#7657F6" : "rgba(242,241,248,0.2)"}
                className={`${t} ${lit ? "group-hover:-translate-y-1.5" : "group-hover:opacity-60"}`}
                style={{ transitionDelay: `${i * 30}ms` }} />
            );
          })}
        </svg>
      );
    case "uiux":
      return (
        <svg {...common}>
          {[40, 80, 120, 160].map((x) => (
            <line key={x} x1={x} y1="14" x2={x} y2="126" stroke="rgba(242,241,248,0.08)" />
          ))}
          {[40, 70, 100].map((y) => (
            <line key={y} x1="20" y1={y} x2="180" y2={y} stroke="rgba(242,241,248,0.08)" />
          ))}
          <path d="M30 110 C 70 110, 80 30, 170 30" stroke="#A5B4FC" strokeWidth="1.6"
            className="transition-all duration-700 group-hover:[d:path('M30_110_C_110_110,_60_30,_170_30')]" />
          <path d="M30 110 L 70 110" stroke="rgba(242,241,248,0.4)"
            className="transition-all duration-700 group-hover:[d:path('M30_110_L_110_110')]" />
          <path d="M170 30 L 80 30" stroke="rgba(242,241,248,0.4)"
            className="transition-all duration-700 group-hover:[d:path('M170_30_L_60_30')]" />
          <rect x="66" y="106" width="8" height="8" fill="#7657F6" className={`${t} group-hover:translate-x-10`} />
          <rect x="76" y="26" width="8" height="8" fill="#7657F6" className={`${t} group-hover:-translate-x-5`} />
          <circle cx="30" cy="110" r="4" fill="#F2F1F8" />
          <circle cx="170" cy="30" r="4" fill="#F2F1F8" />
        </svg>
      );
  }
}
