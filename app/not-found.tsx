import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-32">
      <div className="coord-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x relative">
        <span className="label-mono text-violet-soft">[404] Out of index</span>
        <h1 className="mt-8 text-[clamp(3rem,10vw,8rem)] font-normal leading-[0.9] tracking-[-0.05em] text-ink">
          Lost in space.
        </h1>
        <p className="mt-6 max-w-md text-lg text-mute">
          The coordinates you followed don&apos;t point anywhere. Let&apos;s get you back on course.
        </p>
        <div className="mt-10">
          <Button href="/">Return home</Button>
        </div>
      </div>
    </section>
  );
}
