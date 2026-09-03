import { brand } from "../../lib/brand";

/**
 * Wordmark: a geometric "A" monogram in a rounded plate, set against a
 * lowercase-tracked wordmark. `tone` flips it for dark surfaces.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const isLight = tone === "light";

  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={`${brand.nameFull} — home`}>
      <span
        className={`relative grid size-9 place-items-center rounded-[11px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 ${
          isLight ? "bg-ivory" : "bg-ink"
        }`}
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
          <path
            d="M3.4 19.2 10.4 4.6h1.6l7 14.6h-2.9l-1.7-3.8H8l-1.7 3.8H3.4Zm5.6-6.3h4.8l-2.4-5.4-2.4 5.4Z"
            fill={isLight ? "var(--color-ink)" : "var(--color-ivory)"}
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 size-[7px] rounded-full bg-accent-400 ring-2 ring-ivory/0" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-semibold tracking-[-0.02em] ${
            isLight ? "text-text-invert" : "text-ink"
          }`}
        >
          {brand.name}
          <span className={isLight ? "text-accent-400" : "text-accent"}>.</span>
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[8.5px] font-medium uppercase tracking-[0.28em] ${
            isLight ? "text-muted-invert" : "text-faint"
          }`}
        >
          Health Partners
        </span>
      </span>
    </a>
  );
}
