"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Small figures that illustrate each principle card.
 * The SVG figures are drawn twice: a compact layout for phones (larger type, tighter geometry)
 * and a wide one from md up, so the labels stay legible at both sizes.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEW = { once: true, margin: "0px 0px -20% 0px" } as const;
const MONO = "var(--font-mono)";

const PHONE = "block h-auto w-full md:hidden";
const WIDE = "absolute inset-0 hidden h-full w-full md:block";

type FigureProps = { accent: string };

/* ───────── A: one loop through every discipline ───────── */

type LoopLayout = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  font: number;
  track: number;
  nodes: { label: string; a: number; dx: number; dy: number; anchor: "start" | "middle" | "end" }[];
};

const LOOP_WIDE: LoopLayout = {
  w: 480,
  h: 300,
  cx: 240,
  cy: 150,
  rx: 150,
  ry: 78,
  font: 10,
  track: 1.4,
  nodes: [
    { label: "Strategy", a: -90, dx: 0, dy: -16, anchor: "middle" },
    { label: "Design", a: 0, dx: 14, dy: 4, anchor: "start" },
    { label: "Engineering", a: 90, dx: 0, dy: 26, anchor: "middle" },
    { label: "Infrastructure", a: 180, dx: -14, dy: 4, anchor: "end" },
  ],
};

// Phones: nodes on the diagonals so every label sits above or below its node
const LOOP_PHONE: LoopLayout = {
  w: 320,
  h: 205,
  cx: 160,
  cy: 110,
  rx: 100,
  ry: 56,
  font: 12,
  track: 1,
  nodes: [
    { label: "Strategy", a: -135, dx: 0, dy: -16, anchor: "middle" },
    { label: "Design", a: -45, dx: 0, dy: -16, anchor: "middle" },
    { label: "Engineering", a: 45, dx: 0, dy: 30, anchor: "middle" },
    { label: "Infrastructure", a: 135, dx: 0, dy: 30, anchor: "middle" },
  ],
};

/** Every discipline on one orbit, with a single point passing through all of them. No handoffs. */
export function LoopFigure({ accent }: FigureProps) {
  return (
    <>
      <Loop accent={accent} g={LOOP_PHONE} className={PHONE} />
      <Loop accent={accent} g={LOOP_WIDE} className={WIDE} />
    </>
  );
}

function Loop({ accent, g, className }: FigureProps & { g: LoopLayout; className: string }) {
  const reduce = usePrefersReducedMotion();
  const pos = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return { x: g.cx + g.rx * Math.cos(r), y: g.cy + g.ry * Math.sin(r) };
  };
  const loop = `M${g.cx + g.rx} ${g.cy} A${g.rx} ${g.ry} 0 1 1 ${g.cx - g.rx} ${g.cy} A${g.rx} ${g.ry} 0 1 1 ${g.cx + g.rx} ${g.cy}`;
  return (
    <svg viewBox={`0 0 ${g.w} ${g.h}`} className={className} aria-hidden="true">
      <motion.ellipse
        cx={g.cx}
        cy={g.cy}
        rx={g.rx}
        ry={g.ry}
        fill="none"
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <ellipse
        cx={g.cx}
        cy={g.cy}
        rx={g.rx * 0.66}
        ry={g.ry * 0.62}
        fill="none"
        stroke="#F2F1F8"
        strokeOpacity="0.08"
        strokeDasharray="2 5"
      />
      <circle cx={g.cx} cy={g.cy} r={g.ry * 0.4} fill={accent} fillOpacity="0.12" />
      {["ONE", "TEAM"].map((t, i) => (
        <text
          key={t}
          x={g.cx}
          y={g.cy - 4 + i * (g.font + 4)}
          textAnchor="middle"
          fill="#F2F1F8"
          fontFamily={MONO}
          fontSize={g.font}
          letterSpacing={g.track}
        >
          {t}
        </text>
      ))}
      {g.nodes.map((nd, i) => {
        const q = pos(nd.a);
        return (
          <motion.g
            key={nd.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEW}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.25 }}
          >
            <circle cx={q.x} cy={q.y} r="6" fill="#090B12" stroke={accent} strokeWidth="1.4" />
            <text
              x={q.x + nd.dx}
              y={q.y + nd.dy}
              textAnchor={nd.anchor}
              fill="#8B8DA3"
              fontFamily={MONO}
              fontSize={g.font}
              letterSpacing={g.track}
            >
              {nd.label.toUpperCase()}
            </text>
          </motion.g>
        );
      })}
      {!reduce && (
        <circle r="5" fill={accent}>
          <animateMotion dur="7s" repeatCount="indefinite" path={loop} />
        </circle>
      )}
    </svg>
  );
}

/* ───────── B: every stage signed off ───────── */

/** Each stage of the work signed off by the person accountable for it. */
export function SignOffFigure({ accent }: FigureProps) {
  const rows = ["Architecture", "Implementation", "Review", "Release"];
  return (
    <div
      className="relative flex flex-col justify-center gap-2 p-4 md:absolute md:inset-0 md:gap-3 md:px-10 md:py-6"
      aria-hidden="true"
    >
      {rows.map((r, i) => (
        <motion.div
          key={r}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.22 }}
          className="flex items-center gap-4 rounded-xl border border-line bg-navy/60 px-4 py-2.5 md:py-3"
        >
          <span className="label-mono w-6 tabular-nums text-dim">0{i + 1}</span>
          <span className="font-display text-base text-ink md:text-lg">{r}</span>
          <span className="ml-auto flex items-center gap-2">
            <span className="label-mono text-dim max-sm:hidden">Signed off</span>
            <svg viewBox="0 0 20 20" className="h-5 w-5">
              <circle cx="10" cy="10" r="9" fill="none" stroke={accent} strokeOpacity="0.4" />
              <motion.path
                d="M6 10.5l2.6 2.6L14 7.6"
                fill="none"
                stroke={accent}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEW}
                transition={{ duration: 0.5, ease: EASE, delay: 0.55 + i * 0.22 }}
              />
            </svg>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ───────── C: cost of change over time ───────── */

type CurveLayout = {
  w: number;
  h: number;
  x0: number;
  x1: number;
  y0: number;
  top: number;
  font: number;
  track: number;
  typical: string;
  lasting: string;
  endTypical: number;
  endLasting: number;
  /** Put "Built to last" under its line instead of above it */
  labelBelow: boolean;
};

const CURVE_WIDE: CurveLayout = {
  w: 480,
  h: 300,
  x0: 60,
  x1: 440,
  y0: 240,
  top: 30,
  font: 10,
  track: 1.4,
  typical: "M60 210 C 180 200, 300 150, 440 50",
  lasting: "M60 200 C 180 190, 300 182, 440 176",
  endTypical: 50,
  endLasting: 176,
  labelBelow: false,
};

const CURVE_PHONE: CurveLayout = {
  w: 320,
  h: 210,
  x0: 44,
  x1: 300,
  y0: 166,
  top: 18,
  font: 12,
  track: 1,
  typical: "M44 146 C 120 141, 210 104, 300 36",
  lasting: "M44 139 C 120 133, 210 128, 300 124",
  endTypical: 36,
  endLasting: 124,
  labelBelow: true,
};

/** A conceptual curve: software built to last stays easy to change as the years go by. */
export function LastingFigure({ accent }: FigureProps) {
  return (
    <>
      <Curve accent={accent} g={CURVE_PHONE} className={PHONE} />
      <Curve accent={accent} g={CURVE_WIDE} className={WIDE} />
    </>
  );
}

function Curve({ accent, g, className }: FigureProps & { g: CurveLayout; className: string }) {
  const text = { fontFamily: MONO, fontSize: g.font, letterSpacing: g.track };
  const midY = (g.top + g.y0) / 2;
  return (
    <svg viewBox={`0 0 ${g.w} ${g.h}`} className={className} aria-hidden="true">
      {/* Axes */}
      <line x1={g.x0} y1={g.top} x2={g.x0} y2={g.y0} stroke="#F2F1F8" strokeOpacity="0.18" />
      <line x1={g.x0} y1={g.y0} x2={g.x1} y2={g.y0} stroke="#F2F1F8" strokeOpacity="0.18" />
      {["Year 1", "Year 2", "Year 3"].map((y, i) => {
        const x = g.x0 + ((g.x1 - g.x0) / 3) * (i + 1);
        return (
          <g key={y}>
            <line x1={x} y1={g.y0} x2={x} y2={g.y0 + 6} stroke="#F2F1F8" strokeOpacity="0.3" />
            <line x1={x} y1={g.top} x2={x} y2={g.y0} stroke="#F2F1F8" strokeOpacity="0.05" />
            <text x={x} y={g.y0 + 22} textAnchor={i === 2 ? "end" : "middle"} fill="#5C5F75" {...text}>
              {y.toUpperCase()}
            </text>
          </g>
        );
      })}
      <text
        x={g.x0 - 26}
        y={midY}
        transform={`rotate(-90 ${g.x0 - 26} ${midY})`}
        textAnchor="middle"
        fill="#5C5F75"
        {...text}
      >
        COST OF CHANGE
      </text>

      {/* Curves */}
      <motion.path
        d={g.typical}
        fill="none"
        stroke="#8B8DA3"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        strokeDasharray="4 5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
      />
      <motion.path
        d={g.lasting}
        fill="none"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
      />
      <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={VIEW} transition={{ delay: 1.6, duration: 0.6 }}>
        <circle cx={g.x1} cy={g.endLasting} r="5" fill={accent} />
        <text
          x={g.x1 - 8}
          y={g.labelBelow ? g.endLasting + 24 : g.endLasting - 10}
          textAnchor="end"
          fill="#F2F1F8"
          {...text}
        >
          BUILT TO LAST
        </text>
        <circle cx={g.x1} cy={g.endTypical} r="3.5" fill="#8B8DA3" />
        <text x={g.x1 - 8} y={g.endTypical - 6} textAnchor="end" fill="#8B8DA3" {...text}>
          SHORTCUTS
        </text>
      </motion.g>
    </svg>
  );
}
