import { Reveal } from "./Reveal";

type Props = { index: string; label: string; meta?: string; className?: string };

/** Section header in the COSMIDEX index system: [02] Services ——— meta */
export function SectionLabel({ index, label, meta, className = "" }: Props) {
  return (
    <Reveal className={`flex items-center gap-4 text-mute ${className}`}>
      <span className="label-mono text-violet-soft">[{index}]</span>
      <span className="label-mono text-ink">{label}</span>
      <span className="h-px flex-1 bg-line" />
      {meta && <span className="label-mono hidden text-dim sm:inline">{meta}</span>}
    </Reveal>
  );
}
