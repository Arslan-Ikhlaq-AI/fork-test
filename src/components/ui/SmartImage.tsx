import { useState } from "react";

/**
 * Image with a designed fallback.
 *
 * Placeholder photography is loaded from a CDN, so it can fail (offline demo,
 * blocked network, an expired URL). Rather than a broken image, we render a
 * layered navy/teal panel that keeps the composition intact.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  label,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Short caption shown on the fallback panel. */
  label?: string;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  return (
    <div className={`relative overflow-hidden bg-ink-700 ${className}`}>
      {status !== "failed" && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("failed")}
          className={`size-full object-cover transition-opacity duration-700 ease-[var(--ease-out-quart)] ${
            status === "ready" ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}

      {status !== "ready" && (
        <div
          aria-hidden="true"
          className="grain absolute inset-0 grid place-items-center"
          style={{
            background:
              "radial-gradient(120% 100% at 20% 0%, #1c3346 0%, #101f2e 45%, #0a1420 100%)",
          }}
        >
          <div
            className="grid-lines absolute inset-0 mask-fade-edges opacity-70"
            style={
              {
                "--grid-color": "rgba(247,244,238,0.055)",
                "--grid-size": "54px",
              } as React.CSSProperties
            }
          />
          <div
            className="absolute -left-1/4 top-1/4 size-[70%] rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 65%)" }}
          />
          {status === "failed" && label && (
            <span className="eyebrow relative z-10 max-w-[70%] text-center text-muted-invert">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
