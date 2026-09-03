import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "invert" | "outline-invert";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-pill font-semibold " +
  "transition-[transform,box-shadow,background-color,border-color,color] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] " +
  "will-change-transform hover:-translate-y-[2px] active:translate-y-0";

const variants: Record<Variant, string> = {
  // Midnight fill — the page's single loudest element.
  primary:
    "bg-ink text-text-invert shadow-[0_10px_24px_-14px_rgba(11,22,34,0.75)] " +
    "hover:bg-ink-700 hover:shadow-[0_18px_38px_-16px_rgba(11,22,34,0.55)]",
  // Quiet companion on light surfaces.
  ghost:
    "border border-line-strong bg-surface/70 text-text backdrop-blur-sm " +
    "hover:border-accent/40 hover:bg-surface hover:text-accent hover:shadow-soft",
  // Ivory fill on dark surfaces.
  invert:
    "bg-ivory text-ink hover:bg-white hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]",
  "outline-invert":
    "border border-line-invert text-text-invert hover:border-accent-400/60 hover:bg-white/[0.04] hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[13.5px] tracking-[-0.01em]",
  lg: "h-[54px] px-7 text-[14.5px] tracking-[-0.01em]",
};

export function Button({
  href = "#",
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  children,
}: {
  href?: string;
  variant?: Variant;
  size?: Size;
  /** Renders a trailing arrow that slides on hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {/* Soft teal halo, revealed only on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-pill opacity-0 transition-opacity duration-[var(--dur-base)] group-hover/btn:opacity-100"
        style={{ boxShadow: "0 0 0 1px color-mix(in oklab, var(--color-accent) 35%, transparent), 0 0 28px -6px color-mix(in oklab, var(--color-accent) 45%, transparent)" }}
      />
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="relative size-[15px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
        />
      )}
    </a>
  );
}
