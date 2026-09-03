import { motion } from "framer-motion";

/**
 * Page atmosphere: two very slow drifting glows, a hairline grid faded at the
 * edges, and film grain. Deliberately near-invisible — it exists so large bone
 * areas don't read as flat paint.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm bone base, cooling very slightly toward the foot of the section */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(176deg, #ffffff 0%, var(--color-bone) 42%, #f0ebdf 100%)",
        }}
      />

      <div
        className="grid-lines absolute inset-0 mask-fade-edges"
        style={{ "--grid-size": "88px" } as React.CSSProperties}
      />

      {/* Moss glow — top right */}
      <motion.div
        className="absolute -right-[14%] -top-[24%] size-[48rem] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-moss) 22%, transparent) 0%, transparent 68%)",
        }}
        animate={{ x: [0, 46, -16, 0], y: [0, 32, 62, 0], scale: [1, 1.06, 0.97, 1] }}
        transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Brass warmth — lower left, keeps the bone from going grey */}
      <motion.div
        className="absolute -bottom-[28%] -left-[18%] size-[42rem] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-brass) 26%, transparent) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 38, 10, 0], y: [0, -30, -12, 0] }}
        transition={{ duration: 44, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="grain absolute inset-0 opacity-[0.5]" />
    </div>
  );
}
