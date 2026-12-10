"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";

function WorkCard({ project, index, large }: { project: Project; index: number; large: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 30, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 300, damping: 30, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <Reveal delay={large ? 0 : (index % 2) * 0.1}>
      <Link
        ref={ref}
        href={`/work/${project.slug}`}
        className="group block"
        aria-label={`View project: ${project.name} — ${project.industry}`}
      >
        <div
          onPointerMove={onMove}
          className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-abyss sm:aspect-[16/10] md:rounded-[28px] md:[@media(hover:hover)]:cursor-none"
        >
          <motion.div style={{ y }} className="absolute -inset-y-[6%] inset-x-0">
            <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.025]">
              <ProjectVisual id={project.visual} />
            </div>
          </motion.div>

          <div className="pointer-events-none absolute left-5 top-5 flex gap-2 md:left-7 md:top-7">
            <span className="label-mono rounded-full border border-ink/15 bg-void/50 px-3 py-2 text-ink backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="label-mono rounded-full border border-ink/15 bg-void/50 px-3 py-2 text-ink backdrop-blur-md">
              {project.industry}
            </span>
          </div>

          {/* Cursor-following "View" disc (pointer devices only) */}
          <motion.div
            aria-hidden="true"
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 hidden [@media(hover:hover)]:block"
          >
            <div className="flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-0 items-center justify-center rounded-full bg-ink text-void opacity-0 transition-[transform,opacity] duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
              <span className="text-[13px] font-medium">View project</span>
            </div>
          </motion.div>
        </div>

        <div className={`mt-6 grid gap-4 ${large ? "md:grid-cols-12 md:gap-8" : ""}`}>
          <div className={large ? "md:col-span-5" : ""}>
            <div className="flex items-center gap-3">
              <h3 className="font-display text-3xl tracking-tight text-ink md:text-4xl">{project.name}</h3>
              <span className="label-mono rounded-full border border-line px-2.5 py-1.5 text-dim">{project.year}</span>
            </div>
          </div>
          <div className={large ? "md:col-span-7" : ""}>
            <p className="max-w-xl text-[15px] leading-relaxed text-mute md:text-base">{project.summary}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2" aria-label="Services provided">
                {project.services.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1.5 text-xs text-mute">
                    {s}
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-2 text-sm text-ink">
                <span className="relative">
                  View Project
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionLabel index="03" label="Selected Work" meta={`${projects.length} concept studies`} />

        <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 id="work-title" className="text-[clamp(2.4rem,6vw,5.5rem)] font-normal leading-[0.95] text-ink">
              Products with gravity.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="max-w-sm text-base leading-relaxed text-mute lg:ml-auto">
              A selection of product concepts across finance, logistics, health and enterprise AI —
              each engineered from first principles.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          <WorkCard project={projects[0]} index={0} large />
          <div className="grid gap-20 md:grid-cols-2 md:gap-6 lg:gap-8">
            <WorkCard project={projects[1]} index={1} large={false} />
            <div className="md:pt-32">
              <WorkCard project={projects[2]} index={2} large={false} />
            </div>
          </div>
          <WorkCard project={projects[3]} index={3} large />
        </div>
      </div>
    </section>
  );
}
