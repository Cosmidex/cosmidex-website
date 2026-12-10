"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroSceneHandle } from "./scene";

type Props = { play: boolean; onPointer?: (x: number, y: number) => void };

/** Mounts the Three.js scene lazily and wires it to pointer, scroll and visibility. */
export function HeroCanvas({ play, onPointer }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HeroSceneHandle | null>(null);
  const [failed, setFailed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pointerCb = useRef(onPointer);
  pointerCb.current = onPointer;

  useEffect(() => {
    let disposed = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cleanups: (() => void)[] = [];

    import("./scene")
      .then(({ createHeroScene }) => {
        if (disposed) return;
        let handle: HeroSceneHandle;
        try {
          handle = createHeroScene(canvas, { reducedMotion });
        } catch {
          setFailed(true);
          return;
        }
        handleRef.current = handle;
        setMounted(true);
        if (window.__cosmidexReady) handle.start();

        const onMove = (e: PointerEvent) => {
          const x = (e.clientX / window.innerWidth) * 2 - 1;
          const y = (e.clientY / window.innerHeight) * 2 - 1;
          handle.setPointer(x, y);
          pointerCb.current?.(x, y);
        };
        let lastY = window.scrollY;
        const onScroll = () => {
          const y = window.scrollY;
          handle.setScroll(Math.min(1, y / window.innerHeight), y - lastY);
          lastY = y;
        };
        const onResize = () => handle.resize();

        let inView = true;
        const sync = () => handle.setActive(inView && document.visibilityState === "visible");
        const io = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          sync();
        });
        io.observe(canvas);

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        document.addEventListener("visibilitychange", sync);
        onScroll();

        cleanups.push(() => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onResize);
          document.removeEventListener("visibilitychange", sync);
          io.disconnect();
          handle.dispose();
          handleRef.current = null;
        });
      })
      .catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (play) handleRef.current?.start();
  }, [play, mounted]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* CSS fallback orb: visible until WebGL is ready, or permanently if it fails */}
      <div
        className={`absolute right-[8%] top-1/2 aspect-square w-[min(62vw,620px)] -translate-y-1/2 rounded-full transition-opacity duration-1000 max-lg:left-1/2 max-lg:right-auto max-lg:top-[34%] max-lg:-translate-x-1/2 ${
          mounted && !failed ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #f2f1f8 0%, #a5b4fc 12%, #3c3480 38%, #12142a 62%, transparent 72%)",
          filter: "blur(0.5px)",
        }}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
