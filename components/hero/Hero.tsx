"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HeroCanvas } from "./HeroCanvas";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { useIntroReady } from "@/lib/hooks";

const fmt = (n: number) => `${n >= 0 ? "+" : "−"}${Math.abs(n).toFixed(3)}`;

const fade = (delay: number, play: boolean) => ({
  initial: { opacity: 0, y: 16 },
  animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export function Hero() {
  const ready = useIntroReady();
  const ref = useRef<HTMLElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const setCoords = ({ x, y }: { x: number; y: number }) => {
    if (coordsRef.current) coordsRef.current.textContent = `x ${fmt(x)} · y ${fmt(-y)}`;
  };
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-clip"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(118,87,246,0.20),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_10%_100%,rgba(165,180,252,0.10),transparent_60%)]" />
        <div className="coord-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_45%,black,transparent_75%)]" />
      </div>

      <HeroCanvas play={ready} onPointer={(x, y) => setCoords({ x, y })} />

      {/* Gradient floor so text always reads over the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-void via-void/70 to-transparent"
      />

      {/* Corner registration marks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        {["left-8 top-28", "right-8 top-28", "left-8 bottom-8", "right-8 bottom-8"].map((pos) => (
          <span key={pos} className={`absolute ${pos} font-mono text-xs text-dim`}>
            +
          </span>
        ))}
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14"
      >
        <motion.div {...fade(0.1, ready)} className="mb-8 flex items-center gap-3 text-mute md:mb-10">
          <span className="h-px w-10 bg-violet" />
          <span className="label-mono">Engineering what&apos;s next</span>
        </motion.div>

        <h1 className="font-display text-[clamp(3.4rem,11.5vw,11.5rem)] font-normal leading-[0.88] tracking-[-0.055em] text-ink">
          <SplitText text="We build" play={ready} delay={0.15} className="block" />
          <SplitText
            text="what's next."
            play={ready}
            delay={0.3}
            className="block"
            wordClassName="text-gradient"
          />
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <motion.p
            {...fade(0.7, ready)}
            className="max-w-md text-base leading-relaxed text-mute md:col-span-5 md:text-lg"
          >
            Engineering digital experiences, intelligent software, and products that move
            businesses forward.
          </motion.p>
          <motion.div
            {...fade(0.85, ready)}
            className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end"
          >
            <Button href="/#work">Explore Our Work</Button>
            <Button href="/#contact" variant="ghost" icon="right">
              Let&apos;s Talk
            </Button>
          </motion.div>
        </div>

        {/* HUD strip */}
        <motion.div
          {...fade(1.05, ready)}
          className="mt-12 grid grid-cols-2 gap-y-4 border-t border-line pt-5 text-dim md:mt-16 md:grid-cols-4"
        >
          <span className="label-mono">N° 001 — Origin</span>
          <span ref={coordsRef} className="label-mono hidden tabular-nums md:block" aria-hidden="true">
            x {fmt(0)} · y {fmt(0)}
          </span>
          <span className="label-mono hidden md:block">Software · AI · Products</span>
          <span className="label-mono flex items-center justify-end gap-3">
            Scroll
            <span className="relative h-px w-10 overflow-hidden bg-line-2">
              <motion.span
                className="absolute inset-y-0 left-0 w-1/2 bg-ink"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: [0.76, 0, 0.24, 1] }}
              />
            </span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
