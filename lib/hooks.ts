"use client";

import { useEffect, useState } from "react";

/** True once the intro loader has finished (immediately on repeat visits). */
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__cosmidexReady) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener("cosmidex:ready", on);
    return () => window.removeEventListener("cosmidex:ready", on);
  }, []);
  return ready;
}

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}
