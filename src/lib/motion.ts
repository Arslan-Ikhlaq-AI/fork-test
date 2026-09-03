/**
 * MOTION SYSTEM
 * ----------------------------------------------------------------------------
 * Every animation in the concept pulls its timing from here, so the whole page
 * shares one rhythm. Transform + opacity only — no layout-thrashing properties.
 */
import type { Transition, Variants } from "framer-motion";

/** Signature easing: fast out of the gate, long elegant settle. */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_OUT_QUART: [number, number, number, number] = [0.25, 1, 0.5, 1];

export const DUR = {
  fast: 0.22,
  base: 0.55,
  slow: 0.9,
  reveal: 1.25,
} as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

/** Parent that releases its children in sequence. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Standard fade + rise used across sections. */
export const fadeUp = (y = 18, duration = DUR.base): Variants => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE_OUT_EXPO },
  },
});

export const fadeIn = (duration = DUR.base): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration, ease: EASE_OUT_QUART } },
});

/** Headline lines rise out of an overflow-hidden mask, one after another. */
export const maskedLine: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: DUR.slow, ease: EASE_OUT_EXPO },
  },
};

/** Shared viewport config: play once, trigger slightly before full entry. */
export const inView = { once: true, amount: 0.25, margin: "0px 0px -12% 0px" };
