import { ArrowUpRight, ArrowRight } from "lucide-react";
import { AnchorLink } from "./AnchorLink";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  icon?: "up-right" | "right";
  className?: string;
};

export function Button({ href, children, variant = "primary", icon = "up-right", className = "" }: Props) {
  const Icon = icon === "right" ? ArrowRight : ArrowUpRight;
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full text-sm font-medium transition-[transform,background-color,border-color] duration-500 ease-out-expo";
  const styles =
    variant === "primary"
      ? "bg-ink py-2 pl-6 pr-2 text-void hover:scale-[1.02]"
      : "border border-line-2 py-2 pl-6 pr-2 text-ink hover:border-ink/40 hover:bg-ink/[0.04]";
  const iconWrap =
    variant === "primary"
      ? "bg-void text-ink"
      : "bg-ink/[0.08] text-ink group-hover:bg-ink group-hover:text-void";

  return (
    <AnchorLink href={href} className={`${base} ${styles} ${className}`}>
      <span className="relative">{children}</span>
      <span
        className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${iconWrap}`}
      >
        <Icon
          className={`h-4 w-4 transition-transform duration-500 ease-out-expo ${
            icon === "right"
              ? "group-hover:translate-x-0.5"
              : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          }`}
        />
      </span>
    </AnchorLink>
  );
}
