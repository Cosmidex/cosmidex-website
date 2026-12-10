"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mark } from "@/components/ui/Wordmark";

declare global {
  interface Window {
    __cosmidexReady?: boolean;
  }
}

/** Signals that the intro is finished so hero animations can start. */
function markReady() {
  window.__cosmidexReady = true;
  window.dispatchEvent(new Event("cosmidex:ready"));
}

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Set by the inline head script (repeat visit in this session, or reduced motion).
    const skip = document.documentElement.classList.contains("intro-done");

    if (skip) {
      setVisible(false);
      markReady();
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setVisible(false);
          markReady();
        }, 180);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <noscript>
        <style>{`#cx-loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {visible && (
          <motion.div
            id="cx-loader"
            aria-hidden="true"
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-void p-5 md:p-10"
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between text-mute">
              <span className="label-mono">Cosmidex / Index</span>
              <span className="label-mono">Initialising</span>
            </div>

            <div className="flex flex-col items-center gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-ink"
              >
                <Mark className="h-12 w-12" />
              </motion.div>
              <div className="h-px w-40 overflow-hidden bg-line-2">
                <div
                  className="h-full origin-left bg-ink"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>

            <div className="flex items-end justify-between">
              <span className="font-display text-[22vw] leading-[0.8] font-light tracking-tighter text-ink tabular-nums md:text-[12vw]">
                {String(count).padStart(3, "0")}
              </span>
              <span className="label-mono hidden pb-3 text-mute sm:block">Engineering what&apos;s next</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
