type Props = { className?: string; withMark?: boolean };

/** The COSMIDEX mark: a sphere, its orbital plane and an indexed point. */
export function Mark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <ellipse
        cx="16"
        cy="16"
        rx="14.5"
        ry="5.2"
        transform="rotate(-24 16 16)"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle cx="28.2" cy="10.6" r="2.3" fill="#7657F6" />
    </svg>
  );
}

export function Wordmark({ className = "", withMark = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {withMark && <Mark className="h-6 w-6 shrink-0" />}
      <span className="font-display text-[15px] font-medium tracking-[0.22em]">COSMIDEX</span>
    </span>
  );
}
