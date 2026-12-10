"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { scrollToId } from "./SmoothScroll";

const sectionIds = site.nav.map((n) => n.id);

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string>("top");
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 640 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  // Track the section currently in view.
  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleNav = (e: MouseEvent, id: string) => {
    setOpen(false);
    if (!isHome) return; // let Next navigate to /#id
    e.preventDefault();
    scrollToId(id);
    history.replaceState(null, "", id === "top" ? "/" : `/#${id}`);
  };

  const indicator = hovered ?? active;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="container-x pt-4 md:pt-5">
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500 ${
              scrolled || open
                ? "border-line bg-void/70 backdrop-blur-xl"
                : "border-transparent bg-transparent"
            }`}
          >
            <Link
              href="/#top"
              onClick={(e) => handleNav(e, "top")}
              className="relative z-10 text-ink"
              aria-label="COSMIDEX — home"
            >
              <Wordmark />
            </Link>

            <ul
              className="hidden items-center gap-1 rounded-full border border-line bg-navy/40 p-1 md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {site.nav.map((item) => {
                const isActive = indicator === item.id;
                return (
                  <li key={item.id} className="relative">
                    <Link
                      href={item.href}
                      onClick={(e) => handleNav(e, item.id)}
                      onMouseEnter={() => setHovered(item.id)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`relative z-10 block rounded-full px-4 py-2 text-[13px] transition-colors duration-300 ${
                        isActive ? "text-ink" : "text-mute hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full bg-ink/[0.08] ring-1 ring-ink/10"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Link
                href="/#contact"
                onClick={(e) => handleNav(e, "contact")}
                className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-void transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-peri via-violet-soft to-peri opacity-60 transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Let&apos;s Talk</span>
                <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
              <button
                type="button"
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line-2 md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                <span
                  className={`absolute h-px w-4 bg-ink transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
                />
                <span
                  className={`absolute h-px w-4 bg-ink transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-void px-5 pb-10 pt-28 md:hidden"
          >
            <div className="coord-grid pointer-events-none absolute inset-0 opacity-60" />
            <ul className="relative space-y-1">
              {site.nav.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNav(e, item.id)}
                      className="flex items-baseline gap-4 py-1 font-display text-5xl tracking-tight text-ink"
                    >
                      <span className="label-mono text-dim">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative space-y-6"
            >
              <Link
                href="/#contact"
                onClick={(e) => handleNav(e, "contact")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-medium text-void"
              >
                Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${site.email}`} className="label-mono block text-center text-mute">
                {site.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
