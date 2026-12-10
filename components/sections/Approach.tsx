"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the problem, goals, and opportunities.",
    detail: "Stakeholder sessions, technical audit, user research and a clear definition of success.",
  },
  {
    n: "02",
    title: "Define",
    body: "Establish the product direction and technical foundation.",
    detail: "Architecture decisions, delivery roadmap, prototypes and a scope everyone signs.",
  },
  {
    n: "03",
    title: "Engineer",
    body: "Design, develop, test, and refine the solution.",
    detail: "Weekly releases to staging, automated testing, design and code reviewed together.",
  },
  {
    n: "04",
    title: "Evolve",
    body: "Launch, improve, and scale the product.",
    detail: "Observability, performance budgets, experiments and a roadmap that compounds.",
  },
];

// Orbit geometry (SVG units)
const CX = 300;
const CY = 300;
const RX = 250;
const RY = 120;
const angleFor = (p: number) => Math.PI / 2 + p * Math.PI * 1.5; // starts front-centre
const pointAt = (p: number) => {
  const a = angleFor(p);
  const r2 = (n: number) => Math.round(n * 100) / 100; // stable across server/client
  return { x: r2(CX + RX * Math.cos(a)), y: r2(CY + RY * Math.sin(a)) };
};

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0.05, 0.95], [0, 1], { clamp: true });
  const dotX = useTransform(p, (v) => pointAt(v).x);
  const dotY = useTransform(p, (v) => pointAt(v).y);

  useMotionValueEvent(p, "change", (v) => setActive(Math.min(3, Math.round(v * 3))));

  const step = steps[active];

  return (
    <section aria-labelledby="approach-title" className="relative">
      {/* ── Desktop: pinned orbital timeline ── */}
      <div ref={ref} className="relative hidden h-[360vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_70%_50%,rgba(118,87,246,0.12),transparent_70%)]" />
          <div className="container-x relative grid grid-cols-12 items-center gap-10">
            <div className="col-span-5">
              <SectionLabel index="04" label="Our Approach" />
              <h2 id="approach-title" className="mt-10 text-[clamp(2.4rem,4.4vw,4.5rem)] font-normal leading-[0.95] text-ink">
                A process with
                <br />
                <span className="text-mute">a fixed point.</span>
              </h2>

              <div className="relative mt-14 h-[15rem]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-display text-[5.5rem] font-light leading-none tracking-tighter text-violet-soft tabular-nums">
                        {step.n}
                      </span>
                      <span className="font-display text-4xl tracking-tight text-ink">{step.title}</span>
                    </div>
                    <p className="mt-6 max-w-md text-lg text-ink/90">{step.body}</p>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mute">{step.detail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <ol className="mt-4 grid grid-cols-4 gap-3" aria-label="Process steps">
                {steps.map((s, i) => (
                  <li key={s.n} aria-current={i === active ? "step" : undefined}>
                    <div className="h-px w-full bg-line-2">
                      <div
                        className="h-full bg-ink transition-transform duration-700 ease-out-expo origin-left"
                        style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                      />
                    </div>
                    <span className={`label-mono mt-3 block transition-colors duration-500 ${i === active ? "text-ink" : "text-dim"}`}>
                      {s.n} {s.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-7">
              <svg viewBox="0 0 600 600" className="mx-auto w-full max-w-[640px] overflow-visible" aria-hidden="true">
                <defs>
                  <radialGradient id="ap-core" cx="38%" cy="32%">
                    <stop offset="0" stopColor="#F2F1F8" />
                    <stop offset="0.35" stopColor="#A5B4FC" />
                    <stop offset="0.7" stopColor="#4B3AB8" />
                    <stop offset="1" stopColor="#171A29" />
                  </radialGradient>
                  <filter id="ap-glow"><feGaussianBlur stdDeviation="8" /></filter>
                </defs>
                <g transform="rotate(-14 300 300)">
                  {/* coordinate cross */}
                  <line x1="0" y1="300" x2="600" y2="300" stroke="#F2F1F8" strokeOpacity="0.06" />
                  <ellipse cx={CX} cy={CY} rx={RX + 40} ry={RY + 30} fill="none" stroke="#A5B4FC" strokeOpacity="0.07" strokeDasharray="2 6" />
                  <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#A5B4FC" strokeOpacity="0.22" />
                  {/* back half of orbit hidden behind core */}
                  <circle cx={CX} cy={CY - 10} r="92" fill="url(#ap-core)" />
                  <circle cx={CX} cy={CY - 10} r="92" fill="none" stroke="#F2F1F8" strokeOpacity="0.15" />
                  <motion.path
                    d={`M ${CX} ${CY + RY} A ${RX} ${RY} 0 1 1 ${CX + RX} ${CY}`}
                    fill="none"
                    stroke="#7657F6"
                    strokeWidth="2"
                    style={{ pathLength: p }}
                  />
                  {steps.map((s, i) => {
                    const pt = pointAt(i / 3);
                    const on = i <= active;
                    return (
                      <g key={s.n}>
                        <circle cx={pt.x} cy={pt.y} r={i === active ? 22 : 14} fill="#7657F6" opacity={i === active ? 0.25 : 0.08}
                          style={{ transition: "all .6s cubic-bezier(.16,1,.3,1)" }} />
                        <circle cx={pt.x} cy={pt.y} r="6" fill={on ? "#F2F1F8" : "#171A29"} stroke="#A5B4FC" strokeOpacity={on ? 1 : 0.5}
                          style={{ transition: "fill .6s" }} />
                        <text
                          x={pt.x + (i === 2 ? -20 : 20)}
                          y={pt.y + (i === 0 ? 34 : -16)}
                          textAnchor={i === 2 ? "end" : "start"}
                          transform={`rotate(14 ${pt.x} ${pt.y})`}
                          className="font-mono"
                          fontSize="11"
                          letterSpacing="1.5"
                          fill={i === active ? "#F2F1F8" : "#5C5F75"}
                          style={{ transition: "fill .6s" }}
                        >
                          {s.n} — {s.title.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                  <motion.circle cx={dotX} cy={dotY} r="14" fill="#A5B4FC" opacity="0.5" filter="url(#ap-glow)" />
                  <motion.circle cx={dotX} cy={dotY} r="5" fill="#F2F1F8" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile / tablet: vertical timeline ── */}
      <div className="container-x py-24 md:py-32 lg:hidden">
        <SectionLabel index="04" label="Our Approach" />
        <Reveal>
          <h2 className="mt-12 text-[clamp(2.4rem,8vw,4rem)] font-normal leading-[0.95] text-ink">
            A process with <span className="text-mute">a fixed point.</span>
          </h2>
        </Reveal>
        <ol className="relative mt-14 space-y-12 border-l border-line-2 pl-8">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.05} className="relative">
              <span className="absolute -left-[37px] top-2 h-[9px] w-[9px] rounded-full border border-peri bg-void" />
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl font-light tracking-tighter text-violet-soft">{s.n}</span>
                <h3 className="font-display text-3xl tracking-tight text-ink">{s.title}</h3>
              </div>
              <p className="mt-4 text-ink/90">{s.body}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
