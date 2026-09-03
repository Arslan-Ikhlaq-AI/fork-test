import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { DUR, EASE_OUT_EXPO, inView } from "../../lib/motion";

/** Scroll-triggered fade + rise. The one wrapper used for every section. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = DUR.base,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration, delay, ease: EASE_OUT_EXPO },
      }}
      viewport={inView}
    >
      {children}
    </motion.div>
  );
}
