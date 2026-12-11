"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { LastingFigure, LoopFigure, SignOffFigure } from "./intro/figures";

const statement =
  "COSMIDEX is a technology partner for teams with ambitious ideas. We turn them into reliable digital products — engineered with precision, shipped with intent, and built to scale.";
const emphasis = new Set(["ambitious", "ideas.", "reliable", "digital", "products"]);

// Each principle gets its own accent and a small figure that illustrates it
const principles = [
  {
    k: "A",
    title: "One team, end to end",
    body: "Strategy, design, engineering and infrastructure under one roof — no handoffs, no lost context.",
    accent: "#7657F6",
    glow: "rgba(118,87,246,0.32)",
    fig: "Fig. 03.A — One loop",
    Figure: LoopFigure,
  },
  {
    k: "B",
    title: "Senior by default",
    body: "Experienced engineers write the code and make the calls. Every decision is accountable.",
    accent: "#A5B4FC",
    glow: "rgba(165,180,252,0.22)",
    fig: "Fig. 03.B — Sign-off",
    Figure: SignOffFigure,
  },
  {
    k: "C",
    title: "Built to last",
    body: "Architecture, tests and documentation designed for the team that runs it in year three.",
    accent: "#C9C6FF",
    glow: "rgba(201,198,255,0.18)",
    fig: "Fig. 03.C — Cost of change",
    Figure: LastingFigure,
  },
];

/** "Who we are": the statement lights up word by word, then the principles pile up as illustrated cards. */
export function Intro() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section aria-labelledby="intro-title" className="relative py-28 md:py-44">
      <div className="container-x">
        <SectionLabel index="01" label="Index" meta="Who we are" />
        <h2 id="intro-title" className="sr-only">
          About COSMIDEX
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <OrbitGlyph />
          </div>
          <ScrollStatement className="text-[clamp(1.85rem,4.2vw,4rem)] leading-[1.08] lg:col-span-9" />
        </div>

        <div ref={stackRef} className="mt-24 md:mt-36">
          {principles.map((p, i) => (
            <PrincipleCard key={p.k} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PrincipleCard({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const p = principles[index];
  const n = principles.length;
  // Cards further down the pile shrink and dim a little as the next one lands on them
  const start = index / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - 1 - index) * 0.045]);
  const dim = useTransform(progress, [start, 1], [0, (n - 1 - index) * 0.28]);
  const { Figure } = p;
  const number = `0${index + 1}`;
  const outline = { WebkitTextStroke: `1px ${p.accent}` };

  return (
    <div className="sticky mb-6 md:mb-10" style={{ top: `calc(6.5rem + ${index * 1.5}rem)` }}>
      <motion.article
        style={{ scale, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[1.75rem] border border-line-2 bg-navy shadow-[0_-24px_60px_rgba(9,11,18,0.65)] md:rounded-[2rem]"
      >
        {/* Atmosphere: tinted glow, fine grid, registration marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full"
          style={{ background: `radial-gradient(circle, ${p.glow}, transparent 70%)` }}
        />
        <div
          aria-hidden="true"
          className="coord-grid pointer-events-none absolute inset-0 opacity-50 [background-size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        {["left-4 top-3", "right-4 top-3", "bottom-3 left-4", "bottom-3 right-4"].map((at) => (
          <span key={at} aria-hidden="true" className={`pointer-events-none absolute ${at} font-mono text-xs text-dim`}>
            +
          </span>
        ))}

        <div className="relative grid gap-6 p-5 sm:p-7 md:grid-cols-12 md:gap-10 md:p-12">
          {/* Copy */}
          <div className="flex flex-col md:col-span-5 md:min-h-[22rem]">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
              <span className="label-mono text-dim">Principle {p.k}</span>
              <span className="label-mono ml-auto text-dim max-md:hidden">
                {number} / 0{n}
              </span>
              {/* Phones: the number shares the top row instead of taking its own block */}
              <span
                aria-hidden="true"
                className="ml-auto font-display text-[3.25rem] leading-[0.8] tracking-[-0.06em] text-transparent md:hidden"
                style={outline}
              >
                {number}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="mt-8 hidden font-display text-[8.5rem] leading-none tracking-[-0.06em] text-transparent md:block"
              style={outline}
            >
              {number}
            </span>
            <div className="mt-4 md:mt-auto md:pt-8">
              <h3 className="font-display text-[1.65rem] leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.75rem] md:leading-[1.05]">
                {p.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mute md:mt-4 md:text-base">{p.body}</p>
            </div>
          </div>

          {/* Figure */}
          <figure className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-void/60 md:col-span-7 md:min-h-[15rem]">
            <div className="relative md:flex-1">
              <Figure accent={p.accent} />
            </div>
            <figcaption className="flex items-center justify-between border-t border-line px-5 py-3 text-dim">
              <span className="label-mono">{p.fig}</span>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
            </figcaption>
          </figure>
        </div>

        {/* Dims the card once others pile on top */}
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-void" />
      </motion.article>
    </div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const clean = word.replace(/[.,—]/g, "");
  const isEm = emphasis.has(word) || emphasis.has(clean);
  return (
    <motion.span style={{ opacity }} className={isEm ? "text-peri" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

/** The statement, lighting up word by word as it scrolls through the viewport. */
function ScrollStatement({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");
  return (
    <p ref={ref} className={`font-display font-normal tracking-[-0.035em] text-ink ${className}`}>
      {words.map((w, i) => (
        <Word
          key={i}
          word={w}
          progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
        />
      ))}
    </p>
  );
}

/** Small animated coordinate glyph: a point travelling an inclined orbit. */
function OrbitGlyph() {
  const reduce = usePrefersReducedMotion();
  return (
    <div className="relative aspect-square w-40 text-peri md:w-48" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="2 4" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeOpacity="0.12" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeOpacity="0.12" />
        <g transform="rotate(-28 100 100)">
          <ellipse cx="100" cy="100" rx="90" ry="34" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="100" cy="100" r="22" fill="url(#ig)" />
          <circle r="4.5" fill="#7657F6" cx={reduce ? 190 : 0} cy={reduce ? 100 : 0}>
            {!reduce && (
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                path="M190,100 a90,34 0 1,1 -180,0 a90,34 0 1,1 180,0"
              />
            )}
          </circle>
        </g>
        <defs>
          <radialGradient id="ig" cx="35%" cy="30%">
            <stop offset="0" stopColor="#F2F1F8" />
            <stop offset="0.45" stopColor="#7657F6" />
            <stop offset="1" stopColor="#171A29" />
          </radialGradient>
        </defs>
      </svg>
      <span className="label-mono absolute -bottom-7 left-0 text-dim">Fig. 01 — Orbit</span>
    </div>
  );
}
