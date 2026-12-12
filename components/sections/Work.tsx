"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { Cover, ServiceTags, ViewLink, WorkHeading, linkLabel } from "./work/parts";

// Lines the first card up with the page's container edge
const EDGE = "pl-5 md:pl-10 xl:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]";

type Geo = { lefts: number[]; step: number };

/**
 * Selected work: the projects pass one by one through a focus point.
 * Desktop: the row pins and scrolling down carries it sideways. The project in focus
 * grows to full size, its details appear, its name fills the backdrop and the light
 * shifts to its accent. Phones and tablets: a swipeable row with the same focus states.
 */
export function Work() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo>({ lefts: [], step: 1 });
  const [desktop, setDesktop] = useState(false);
  const [active, setActive] = useState(0);
  const n = projects.length;

  // Card positions on the row; on desktop the row travels until the last project reaches focus
  useLayoutEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      const cards = Array.from(strip.querySelectorAll<HTMLElement>("[data-card]"));
      const lefts = cards.map((c) => c.offsetLeft);
      setGeo({ lefts, step: Math.max(1, (lefts[1] ?? 1) - (lefts[0] ?? 0)) });
      setDesktop(mq.matches);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(strip);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const dist = desktop && geo.lefts.length ? geo.lefts[n - 1] - geo.lefts[0] : 0;
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * dist);
  // How far the row has moved, counted in cards
  const pos = useTransform(scrollYProgress, (v) => (dist ? (v * dist) / geo.step : 0));

  useMotionValueEvent(pos, "change", (v) => {
    if (!dist) return;
    const i = Math.min(n - 1, Math.max(0, Math.round(v)));
    if (i !== active) setActive(i);
  });
  const onSwipe = () => {
    const s = scrollerRef.current;
    if (!s || dist) return;
    if (s.scrollLeft + s.clientWidth >= s.scrollWidth - 4) return setActive(n - 1);
    const i = Math.min(n - 1, Math.max(0, Math.round(s.scrollLeft / geo.step)));
    if (i !== active) setActive(i);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative pb-24 pt-24 md:pb-36 md:pt-36 lg:pb-0">
      <WorkHeading className="container-x" />

      <div
        ref={outerRef}
        style={{ "--track": `${dist}px` } as CSSProperties}
        className="relative mt-14 md:mt-20 lg:mt-0 lg:h-[calc(100vh+var(--track))]"
      >
        <div className="relative overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:pt-20">
          {/* Light that shifts to the project in focus */}
          {projects.map((x, i) => (
            <div
              key={x.slug}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
              style={{
                opacity: i === active ? 1 : 0,
                background: `radial-gradient(ellipse 55% 60% at 38% 58%, ${x.accent}38, transparent 70%)`,
              }}
            />
          ))}

          {/* Pinned title bar with scroll progress */}
          <div className="container-x relative hidden items-center gap-6 lg:flex">
            <span className="label-mono text-violet-soft">[03]</span>
            <span className="label-mono text-ink">Selected Work</span>
            <div className="relative h-px flex-1 bg-line">
              <motion.span
                style={{ scaleX: scrollYProgress }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-violet to-peri"
              />
            </div>
          </div>

          <div className="relative lg:flex-1">
            {/* The project's name, outlined, behind the row */}
            <div
              aria-hidden="true"
              className="container-x pointer-events-none relative h-[4.5rem] lg:absolute lg:inset-x-0 lg:top-[clamp(0.5rem,3vh,2rem)] lg:h-[clamp(7rem,15vw,15rem)]"
            >
              <div className="relative h-full">
                {projects.map((x, i) => (
                  <span
                    key={x.slug}
                    className={`absolute left-0 top-0 font-display text-[4.25rem] leading-none tracking-[-0.05em] text-transparent transition-[opacity,transform] duration-700 ease-out-expo lg:text-[clamp(7rem,15vw,15rem)] ${
                      i === active ? "translate-y-0 opacity-75" : i < active ? "-translate-y-4 opacity-0" : "translate-y-6 opacity-0"
                    }`}
                    style={{ WebkitTextStroke: `1.5px ${x.accent}` }}
                  >
                    {x.name}
                  </span>
                ))}
              </div>
            </div>

            <div
              ref={scrollerRef}
              onScroll={onSwipe}
              className="relative mt-4 snap-x snap-mandatory scroll-pl-5 overflow-x-auto pb-2 [scrollbar-width:none] md:scroll-pl-10 lg:mt-[clamp(5rem,17vh,10rem)] lg:snap-none lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              <motion.div
                ref={stripRef}
                style={{ x }}
                className={`flex w-max items-start gap-5 pr-5 md:gap-8 md:pr-10 lg:gap-12 lg:pr-0 ${EDGE}`}
              >
                {projects.map((x, i) => (
                  <FocusCard
                    key={x.slug}
                    project={x}
                    index={i}
                    pos={pos}
                    desktop={desktop}
                    focused={i === active}
                  />
                ))}

                {/* Closing card */}
                <div className="flex w-[70vw] shrink-0 snap-start flex-col justify-center self-stretch border-l border-line pl-8 md:w-[34vw] lg:w-[24rem] lg:pl-12">
                  <span className="label-mono text-dim">Your product next?</span>
                  <p className="mt-6 font-display text-[clamp(1.75rem,2.4vw,2.4rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                    Have something with gravity in mind?
                  </p>
                  <a
                    href="/#contact"
                    className="group mt-8 inline-flex w-max items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-medium text-void transition-colors hover:bg-peri"
                  >
                    Start a conversation
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Phones and tablets: progress and swipe hint */}
          <div className="container-x relative mt-8 flex items-center gap-6 lg:hidden">
            <div className="relative h-px flex-1 bg-line">
              <span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet to-peri transition-[width] duration-700 ease-out-expo"
                style={{ width: `${((active + 1) / n) * 100}%` }}
              />
            </div>
            <span className="label-mono flex items-center gap-2 text-dim">
              Swipe <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FocusCard({
  project: p,
  index,
  pos,
  desktop,
  focused,
}: {
  project: Project;
  index: number;
  pos: MotionValue<number>;
  desktop: boolean;
  focused: boolean;
}) {
  // Distance from the focus point, in cards: 0 when this one is in focus
  const away = useTransform(pos, (v) => Math.min(1, Math.abs(index - v)));
  const scale = useTransform(away, [0, 1], [1, 0.86]);
  const opacity = useTransform(away, [0, 1], [1, 0.4]);
  // The artwork drifts against the direction of travel
  const driftX = useTransform(pos, (v) => `${Math.max(-6, Math.min(6, (index - v) * 5))}%`);

  return (
    <motion.article
      data-card
      style={desktop ? { scale, opacity, transformOrigin: "0% 40%" } : undefined}
      className={`w-[86vw] shrink-0 snap-start md:w-[72vw] lg:w-[min(52vw,calc((100vh-28rem)*1.6))] ${
        desktop ? "" : `transition-opacity duration-700 ${focused ? "opacity-100" : "opacity-50"}`
      }`}
    >
      <Link href={`/work/${p.slug}`} className="group block" aria-label={linkLabel(p)}>
        <Cover project={p} index={index} driftX={desktop ? driftX : undefined} className="aspect-[4/3] sm:aspect-[16/10]" />

        {/* Details appear for the project in focus */}
        <div
          className={`mt-5 transition-all duration-700 ease-out-expo ${
            focused ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 max-lg:translate-y-0 max-lg:opacity-60"
          }`}
        >
          <div className="flex items-center gap-3">
            <h3 className="font-display text-3xl tracking-tight text-ink">{p.name}</h3>
            <span className="label-mono rounded-full border border-line px-2.5 py-1.5 text-dim">{p.year}</span>
          </div>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute lg:line-clamp-2">{p.summary}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <ServiceTags project={p} />
            <ViewLink />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
