"use client";

import { useIntroReady } from "@/lib/hooks";
import { KineticHero } from "./KineticHero";

export function Hero() {
  const ready = useIntroReady();
  return <KineticHero play={ready} />;
}
