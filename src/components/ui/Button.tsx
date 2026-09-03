import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "invert" | "quiet-invert";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap " +
  "rounded-pill font-semibold transition-[transform,box-shadow,border-color,color] " +
  "duration-[var(--dur-base)] ease-[var(--ease-out-expo)] will-change-transform " +
  "hover:-translate-y-[2px] active:translate-y-0";

const variants: Record<Variant, string> = {
  /* Pine fill — the page's single loudest element. */
  primary:
    "bg-ink text-text-invert shadow-[0_10px_26px_-16px_rgba(8,21,15,0.85)] " +
    "hover:shadow-[0_20px_40px_-18px_rgba(8,21,15,0.6)]",
  /* Quiet companion on light surfaces. */
  ghost:
    "border border-line-strong bg-surface/60 text-text backdrop-blur-sm " +
    "hover:border-brass/50 hover:text-moss hover:shadow-soft",
  /* Bone fill on dark surfaces. */
  invert: "bg-bone text-ink hover:shadow-[0_20px_44px_-20px_rgba(0,0,0,0.75)]",
  /* Outlined on dark surfaces. */
  "quiet-invert":
    "border border-line-invert text-text-invert hover:border-brass/50 hover:text-brass-200",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[13px] tracking-[-0.005em]",
  lg: "h-[54px] px-7 text-[14px] tracking-[-0.005em]",
};

/** Fill that sweeps up from the bottom edge on hover, behind the label. */
const sweep: Record<Variant, string> = {
  primary: "bg-moss-600",
  ghost: "bg-bone-200",
  invert: "bg-brass-200",
  "quiet-invert": "bg-white/[0.06]",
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
  /** Trailing arrow that slides on hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[520ms] ease-[var(--ease-out-expo)] group-hover/btn:scale-y-100 ${sweep[variant]}`}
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
