import { motion } from "framer-motion";

/**
 * Page atmosphere: two very slow drifting glows, a hairline grid faded at the
 * edges, and a film grain. Deliberately near-invisible — it exists to keep
 * large ivory areas from reading as flat.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm ivory base with a cool lift toward the top-right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(178deg, #ffffff 0%, var(--color-ivory) 38%, #f6f2ea 100%)",
        }}
      />

      <div
        className="grid-lines absolute inset-0 mask-fade-edges"
        style={{ "--grid-size": "84px" } as React.CSSProperties}
      />

      {/* Teal glow — top right */}
      <motion.div
        className="absolute -right-[12%] -top-[22%] size-[46rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-accent) 26%, transparent) 0%, transparent 68%)",
        }}
        animate={{ x: [0, 44, -18, 0], y: [0, 30, 60, 0], scale: [1, 1.06, 0.98, 1] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Navy haze — lower left */}
      <motion.div
        className="absolute -bottom-[26%] -left-[16%] size-[40rem] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-ink) 16%, transparent) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 36, 8, 0], y: [0, -28, -10, 0] }}
        transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Brass whisper — keeps the ivory warm rather than grey */}
      <div
        className="absolute left-[38%] top-[8%] size-[30rem] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-brass) 22%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="grain absolute inset-0 opacity-[0.55]" />
    </div>
  );
}
