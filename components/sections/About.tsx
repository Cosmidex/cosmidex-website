import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Gyroscope } from "@/components/visuals/Gyroscope";

const pillars = [
  {
    label: "Philosophy",
    title: "Precision over noise.",
    body: "We favour fewer, better decisions. Every feature, dependency and pixel has to earn its place in the product.",
  },
  {
    label: "Vision",
    title: "Software that compounds.",
    body: "The best products get easier to change over time. We build foundations that make year three faster than month one.",
  },
  {
    label: "Technology",
    title: "Tools follow the problem.",
    body: "We are framework-fluent, not framework-loyal. AI, cloud and code are chosen for fit, measured, and kept honest.",
  },
];

const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "Python", "Go", "Rust", "Swift", "Kotlin",
  "React Native", "PostgreSQL", "Kubernetes", "AWS", "GCP", "LLMs", "Vector search", "WebGL",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip py-24 md:py-36">
      <div className="container-x">
        <SectionLabel index="05" label="About COSMIDEX" meta="Philosophy · Vision" />

        <div className="mt-14 grid items-center gap-14 md:mt-20 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative mx-auto max-w-[460px]">
              <Gyroscope className="w-full" />
              <div className="mt-6 flex justify-between text-dim">
                <span className="label-mono">Fig. 02 — Dimension</span>
                <span className="label-mono">φ 1.618</span>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <h2 id="about-title" className="text-[clamp(2.4rem,5.6vw,5.25rem)] font-normal leading-[0.95] text-ink">
                Technology is the medium.
                <br />
                <span className="text-gradient">Clarity is the craft.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-mute">
                COSMIDEX is an independent technology company. We exist for the space between an
                ambitious idea and a product people rely on — the part where vision meets
                constraints, and engineering decides the outcome.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
                The name comes from the cosmos and the index: the infinite set of what is possible,
                and the discipline to map it, measure it and build it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.08}>
              <div className="group h-full border-t border-line-2 pt-6 transition-colors duration-500 hover:border-violet">
                <span className="label-mono text-violet-soft">{p.label}</span>
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-ink">{p.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mute">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Stack marquee */}
      <div className="mt-24 border-y border-line py-6 md:mt-32" aria-label="Technologies we work with">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
            {[...stack, ...stack].map((s, i) => (
              <li
                key={i}
                aria-hidden={i >= stack.length ? true : undefined}
                className="flex shrink-0 items-center gap-12 font-display text-2xl tracking-tight text-mute md:text-3xl"
              >
                {s}
                <span className="h-1.5 w-1.5 rounded-full bg-violet/70" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
