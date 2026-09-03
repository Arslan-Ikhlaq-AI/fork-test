import { brand } from "../../lib/brand";

/**
 * Wordmark: an "A" monogram cut from a pine plate, with a brass pip.
 * `tone` flips it for dark surfaces.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const isLight = tone === "light";

  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={`${brand.nameFull} — home`}>
      <span
        className={`relative grid size-9 shrink-0 place-items-center rounded-[10px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 ${
          isLight ? "bg-bone" : "bg-ink"
        }`}
      >
        <svg viewBox="0 0 24 24" className="size-[17px]" aria-hidden="true">
          <path
            d="M3.4 19.2 10.4 4.6h1.8l7 14.6h-2.9l-1.6-3.6H7.9l-1.6 3.6H3.4Zm5.5-6h5.4l-2.7-6-2.7 6Z"
            fill={isLight ? "var(--color-ink)" : "var(--color-bone)"}
          />
        </svg>
        <span className="absolute -right-[3px] -top-[3px] size-[7px] rounded-full bg-brass" />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[20px] tracking-[-0.015em] ${
            isLight ? "text-text-invert" : "text-ink"
          }`}
        >
          Axis
          <span className="text-brass">.</span>
        </span>
        <span
          className={`mt-[5px] whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.3em] ${
            isLight ? "text-muted-invert" : "text-faint"
          }`}
        >
          Health Partners
        </span>
      </span>
    </a>
  );
}
