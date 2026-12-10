"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks";

const statement =
  "COSMIDEX is a technology partner for teams with ambitious ideas. We turn them into reliable digital products — engineered with precision, shipped with intent, and built to scale.";
const emphasis = new Set(["ambitious", "ideas.", "reliable", "digital", "products"]);

const principles = [
  {
    k: "A",
    title: "One team, end to end",
    body: "Strategy, design, engineering and infrastructure under one roof — no handoffs, no lost context.",
  },
  {
    k: "B",
    title: "Senior by default",
    body: "Experienced engineers write the code and make the calls. Every decision is accountable.",
  },
  {
    k: "C",
    title: "Built to last",
    body: "Architecture, tests and documentation designed for the team that runs it in year three.",
  },
];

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

export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section aria-labelledby="intro-title" className="relative py-28 md:py-44">
      <div className="container-x">
        <SectionLabel index="01" label="Index" meta="Who we are" />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal>
              <OrbitGlyph />
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <h2 id="intro-title" className="sr-only">
              About COSMIDEX
            </h2>
            <p
              ref={ref}
              className="font-display text-[clamp(1.85rem,4.2vw,4rem)] font-normal leading-[1.08] tracking-[-0.035em] text-ink"
            >
              {words.map((w, i) => (
                <Word
                  key={i}
                  word={w}
                  progress={scrollYProgress}
                  range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
                />
              ))}
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-28 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.08} className="bg-void p-7 md:p-9">
              <div className="flex items-center justify-between">
                <span className="label-mono text-dim">Principle {p.k}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-violet" />
              </div>
              <h3 className="mt-10 text-xl font-medium tracking-tight text-ink md:text-2xl">{p.title}</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mute">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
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
