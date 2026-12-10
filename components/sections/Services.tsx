"use client";

import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceGlyph } from "@/components/visuals/ServiceGlyph";

// Bento spans on large screens: varied rhythm, still a calm 6-col grid.
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];
const wide = [true, false, false, true, false, false];

function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionLabel index="02" label="Services" meta="Six disciplines" />

        <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2
              id="services-title"
              className="text-[clamp(2.4rem,6vw,5.5rem)] font-normal leading-[0.95] text-ink"
            >
              Six disciplines.
              <br />
              <span className="text-mute">One engineering standard.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="max-w-sm text-base leading-relaxed text-mute lg:ml-auto">
              We cover the full arc of a product — from the systems underneath to the interface
              people touch — so nothing gets lost between teams.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 2) * 0.08} className={spans[i]}>
              <article
                onPointerMove={track}
                className="spotlight group relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-navy/70 to-abyss p-7 transition-colors duration-500 hover:border-line-2 md:p-8"
              >
                <header className="relative flex items-center justify-between">
                  <span className="label-mono text-dim">
                    {s.index} <span className="text-violet-soft">/</span> 06
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-2 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:border-violet group-hover:bg-violet group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </header>

                <div
                  className={`relative mx-auto my-6 flex w-full flex-1 items-center justify-center ${
                    wide[i] ? "max-w-[22rem]" : "max-w-[15rem]"
                  }`}
                >
                  <div className="absolute inset-x-8 bottom-2 top-8 rounded-full bg-violet/10 blur-3xl transition-opacity duration-700 group-hover:bg-violet/20" />
                  <ServiceGlyph id={s.id} className="relative" />
                </div>

                <div className={`relative ${wide[i] ? "lg:grid lg:grid-cols-2 lg:items-end lg:gap-8" : ""}`}>
                  <h3 className="text-2xl font-medium leading-tight tracking-tight text-ink md:text-[1.75rem]">
                    {s.title}
                  </h3>
                  <div>
                    <p className="mt-3 text-[15px] leading-relaxed text-mute lg:mt-0">{s.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${s.title} capabilities`}>
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="rounded-full border border-line px-3 py-1.5 text-xs text-mute transition-colors duration-500 group-hover:border-line-2 group-hover:text-ink/80"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
