import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { heroMarks, images } from "../lib/brand";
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

/** Load choreography — header (0.12s) → eyebrow → headline → rule → copy → CTAs. */
const T = {
  rail: 1.5,
  eyebrow: 0.32,
  headline: 0.44,
  rule: 1.16,
  lead: 1.02,
  cta: 1.18,
  marks: 1.34,
  image: 0.48,
  inset: 1.4,
  caption: 1.24,
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "15%"]);
  const insetY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "34%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "7%"]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--spacing-header)+3rem)] lg:pb-28"
    >
      <AmbientBackground />

      {/* Rotated rail on the far left — a print-layout detail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: T.rail }}
        className="pointer-events-none absolute left-7 top-1/2 hidden -translate-y-1/2 min-[1440px]:block"
        aria-hidden="true"
      >
        <div className="flex rotate-180 items-center gap-3 [writing-mode:vertical-rl]">
          <span className="h-10 w-px bg-brass/50" />
          <span className="micro text-faint">Est. 2026 — United States</span>
        </div>
      </motion.div>

      <Container className="relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ---------------------------------------------------- LEFT / TYPE */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: T.eyebrow }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span className="h-px w-9 bg-gradient-to-r from-brass to-moss/40" />
              <span className="eyebrow tracking-[0.15em] text-moss sm:tracking-[0.2em]">
                Medical Billing
              </span>
              <span className="size-[3px] rotate-45 bg-brass" />
              <span className="eyebrow tracking-[0.15em] text-muted sm:tracking-[0.2em]">
                Revenue Cycle Management
              </span>
            </motion.div>

            <h1 className="mt-8 font-display text-display-xl text-ink">
              {HEADLINE.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className={`block ${line.italic ? "italic text-moss" : ""}`}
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
              className="mt-9 block h-px w-24 origin-left bg-gradient-to-r from-brass via-brass/60 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: T.rule }}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: T.lead }}
              className="mt-7 max-w-[34rem] text-lead text-pretty text-muted"
            >
              We help healthcare practices simplify medical billing, improve their revenue
              cycle, and spend more time focused on their patients.
            </motion.p>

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

            {/* Three quiet qualitative marks — no logos, no statistics */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: T.marks }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {heroMarks.map((mark, i) => (
                <li key={mark} className="flex items-center gap-5">
                  {i > 0 && <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />}
                  <span className="flex items-center gap-2 text-[12px] font-medium text-faint">
                    <span className="size-[3px] rotate-45 bg-brass" />
                    {mark}
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* --------------------------------------------------- RIGHT / IMAGE */}
          <div className="relative lg:col-span-5">
            {/* Offset outline plate behind the frame */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: T.image + 0.4 }}
              className="absolute -right-5 -top-7 hidden size-[52%] rounded-frame-lg border border-brass/30 md:block lg:-right-7 lg:-top-9"
            />

            {/* Main frame: a curtain wipe reveals it, the photo scales down inside */}
            <motion.div
              initial={{ clipPath: "inset(0% 0% 100% 0% round 36px)", opacity: 0.35 }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 36px)", opacity: 1 }}
              transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay: T.image }}
              className="relative z-10 overflow-hidden rounded-frame-lg shadow-frame"
            >
              <motion.div style={{ y: imageY }} className="relative aspect-4/5 sm:aspect-3/2 lg:aspect-4/5">
                <motion.div
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.9, ease: EASE_OUT_EXPO, delay: T.image }}
                  className="size-full"
                >
                  <SmartImage
                    src={images.hero.src}
                    alt={images.hero.alt}
                    className="size-full"
                    imgClassName="duotone"
                    label="Editorial healthcare photography"
                  />
                </motion.div>
              </motion.div>

              {/* Scrim — keeps the caption legible over any photograph */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(198deg, rgba(8,21,15,0) 30%, rgba(8,21,15,0.30) 62%, rgba(8,21,15,0.78) 100%)",
                }}
              />
              {/* Pine tint, barely there — ties the photograph to the palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    "linear-gradient(158deg, color-mix(in oklab, var(--color-moss) 46%, transparent) 0%, transparent 52%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-frame-lg ring-1 ring-inset ring-brass/20"
              />

              {/* Caption strip inside the frame */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: T.caption }}
                className="absolute inset-x-3 bottom-3 z-20 rounded-card border border-white/15 bg-ink/35 p-4 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-5"
              >
                <p className="font-display text-[21px] leading-tight tracking-[-0.015em] text-text-invert sm:text-[23px]">
                  Built around <span className="italic text-brass-200">your practice.</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Medical Billing", "Revenue Cycle Management"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill border border-white/18 px-2.5 py-1 text-[10px] font-semibold tracking-[0.03em] text-text-invert/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Secondary inset photograph, overlapping the frame's left edge */}
            <motion.div
              style={{ y: insetY }}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: T.inset }}
              className="absolute -left-8 top-[12%] z-20 hidden size-[8.5rem] overflow-hidden rounded-card shadow-lift ring-1 ring-brass/30 md:block lg:-left-12 lg:size-[9.5rem]"
            >
              <SmartImage
                src={images.heroInset.src}
                alt={images.heroInset.alt}
                className="size-full"
                imgClassName="duotone"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(180deg, rgba(8,21,15,0) 40%, rgba(8,21,15,0.4) 100%)" }}
              />
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: cueOpacity }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 lg:flex"
      >
        <span className="micro text-faint">Scroll</span>
        <motion.span
          className="grid size-8 place-items-center rounded-full border border-line-strong text-brass"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-3.5" strokeWidth={1.6} />
        </motion.span>
      </motion.div>
    </section>
  );
}
