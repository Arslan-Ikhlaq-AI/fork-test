import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "../lib/brand";
import { DUR, EASE_OUT_EXPO, maskedLine } from "../lib/motion";
import { AmbientBackground } from "./ui/AmbientBackground";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { SmartImage } from "./ui/SmartImage";

const HEADLINE = [
  { text: "Less Billing Stress.", italic: false },
  { text: "More Focus on", italic: false },
  { text: "Your Practice.", italic: true },
];

/** Load sequence: header (0.1s) → eyebrow → headline lines → copy → CTAs → image. */
const T = {
  eyebrow: 0.34,
  headline: 0.46,
  lead: 1.06,
  cta: 1.2,
  image: 0.5,
  float: 1.45,
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "6%"]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-[calc(var(--spacing-header)+3.5rem)] lg:pb-24"
    >
      <AmbientBackground />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* ---------------------------------------------------- LEFT / TYPE */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: T.eyebrow }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span className="h-px w-8 bg-gradient-to-r from-accent to-brass/50" />
              <span className="eyebrow tracking-[0.16em] text-accent sm:tracking-[0.22em]">
                Medical Billing
              </span>
              <span className="size-1 rounded-full bg-brass/70" />
              <span className="eyebrow tracking-[0.16em] text-muted sm:tracking-[0.22em]">
                Revenue Cycle Management
              </span>
            </motion.div>

            {/* Headline — each line rises out of its own mask */}
            <h1 className="mt-7 font-display text-display-xl text-ink">
              {HEADLINE.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className={`block ${line.italic ? "italic text-ink-600" : ""}`}
                    variants={maskedLine}
                    initial="hidden"
                    animate="visible"
                    transition={{
                      duration: DUR.slow,
                      ease: EASE_OUT_EXPO,
                      delay: T.headline + i * 0.11,
                    }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.span
              aria-hidden="true"
              className="mt-8 block h-px w-16 origin-left bg-gradient-to-r from-accent to-accent/0"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: T.headline + 0.8 }}
            />

            {/* Supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: T.lead }}
              className="mt-6 max-w-[34rem] text-lead text-pretty text-muted"
            >
              We help healthcare practices simplify medical billing, improve their revenue
              cycle, and spend more time focused on their patients.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: T.cta }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <Button href="#consultation" size="lg">
                Book a Free Consultation
              </Button>
              <Button href="#services" variant="ghost" size="lg" arrow>
                Explore Our Services
              </Button>
            </motion.div>
          </motion.div>

          {/* --------------------------------------------------- RIGHT / IMAGE */}
          <div className="relative lg:col-span-5">
            {/* Offset outline shape behind the frame */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: T.image + 0.35 }}
              className="absolute -right-4 -top-6 hidden size-[46%] rounded-frame-lg border border-accent/25 md:block lg:-right-6 lg:-top-8"
            />

            {/* The frame itself: a curtain wipe reveals it, the photo scales down inside */}
            <motion.div
              initial={{ clipPath: "inset(0% 0% 100% 0% round 40px)", opacity: 0.4 }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 40px)", opacity: 1 }}
              transition={{ duration: 1.35, ease: EASE_OUT_EXPO, delay: T.image }}
              className="relative z-10 overflow-hidden rounded-frame-lg shadow-frame"
            >
              <motion.div style={{ y: imageY }} className="relative aspect-4/5 sm:aspect-3/2 lg:aspect-4/5">
                <motion.div
                  initial={{ scale: 1.18 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.8, ease: EASE_OUT_EXPO, delay: T.image }}
                  className="size-full"
                >
                  <SmartImage
                    src={images.hero.src}
                    alt={images.hero.alt}
                    className="size-full"
                    label="Editorial healthcare photography"
                  />
                </motion.div>
              </motion.div>

              {/* Gradient scrim — keeps the floating card legible over any photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(196deg, rgba(11,22,34,0) 34%, rgba(11,22,34,0.24) 66%, rgba(11,22,34,0.68) 100%)",
                }}
              />
              {/* Teal tint, barely there — ties the photo to the palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    "linear-gradient(160deg, color-mix(in oklab, var(--color-accent) 40%, transparent) 0%, transparent 55%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-frame-lg ring-1 ring-inset ring-white/12" />
            </motion.div>

            {/* Floating glass card */}
            <motion.div
              initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.95, ease: EASE_OUT_EXPO, delay: T.float }}
              className="absolute -bottom-7 left-4 z-20 w-[min(17.5rem,80%)] sm:-bottom-9 sm:left-6 lg:-left-9 lg:w-[17.5rem]"
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-card border border-white/25 bg-white/78 p-5 shadow-glass backdrop-blur-xl backdrop-saturate-150"
              >
                <p className="font-display text-[22px] leading-tight tracking-[-0.015em] text-ink">
                  Built around <span className="italic">your practice.</span>
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["Medical Billing", "Revenue Cycle Management"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill border border-line bg-ivory/80 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.02em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="eyebrow text-[9px] text-faint">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line-strong">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={{ y: ["-100%", "260%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
