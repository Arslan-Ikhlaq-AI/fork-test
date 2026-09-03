import { motion } from "framer-motion";
import { ArrowUpRight, FileText, RotateCcw, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { images } from "../lib/brand";
import { EASE_OUT_EXPO, inView } from "../lib/motion";
import { Container } from "./ui/Container";
import { CornerMarks } from "./ui/CornerMarks";
import { Reveal } from "./ui/Reveal";
import { SmartImage } from "./ui/SmartImage";

type Block = {
  index: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
  /** Editorial offset — breaks the row out of a rigid three-up. */
  offset: string;
};

const BLOCKS: Block[] = [
  {
    index: "01",
    title: "Medical Billing",
    copy: "Clean claims, submitted on time, tracked from charge entry to payment.",
    icon: FileText,
    image: images.billing,
    offset: "lg:mt-0",
  },
  {
    index: "02",
    title: "Denial Management",
    copy: "Every denial worked to root cause, appealed quickly, and prevented next time.",
    icon: RotateCcw,
    image: images.denials,
    offset: "lg:mt-9",
  },
  {
    index: "03",
    title: "Revenue Cycle Support",
    copy: "A team that sits alongside your practice, from eligibility through collections.",
    icon: Stethoscope,
    image: images.revenue,
    offset: "lg:mt-18",
  },
];

/**
 * Preview of how the visual system continues below the hero — the palette
 * inverts to deep pine and the cards become glass with brass numerals.
 */
export function SectionPreview() {
  return (
    <section
      id="services"
      className="grain relative isolate overflow-hidden bg-ink-800 py-[var(--section-y)] text-text-invert"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-x-0 top-0 h-64"
          style={{ background: "linear-gradient(180deg, #12291f 0%, transparent 100%)" }}
        />
        <div
          className="grid-lines absolute inset-0 mask-fade-edges"
          style={
            { "--grid-color": "rgba(246,243,234,0.04)", "--grid-size": "96px" } as React.CSSProperties
          }
        />
        <motion.div
          className="absolute -top-48 left-1/2 size-[54rem] -translate-x-1/2 rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-moss) 40%, transparent) 0%, transparent 66%)",
          }}
          animate={{ opacity: [0.45, 0.7, 0.45], scale: [1, 1.07, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute bottom-0 right-[8%] size-[32rem] rounded-full opacity-60 blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-brass) 24%, transparent) 0%, transparent 70%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="relative">
          <CornerMarks className="-inset-x-4 -inset-y-6 hidden lg:block" />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[36rem]">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-gradient-to-r from-brass to-transparent" />
                  <span className="eyebrow text-brass">What we handle</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-6 font-display text-display-lg text-text-invert">
                  Your Revenue Cycle.
                  <span className="block italic text-brass-200">Handled With Care.</span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.16} className="lg:max-w-[21rem] lg:pb-2">
              <p className="text-[15px] leading-[1.75] text-pretty text-muted-invert">
                One team across billing, coding and collections — so nothing falls between
                the gaps in your practice.
              </p>
            </Reveal>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          variants={{ visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } } }}
          className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:items-start lg:gap-6"
        >
          {BLOCKS.map((block) => (
            <BlockCard key={block.index} block={block} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function BlockCard({ block }: { block: Block }) {
  const Icon = block.icon;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.78, ease: EASE_OUT_EXPO } },
      }}
      className={`group relative flex flex-col overflow-hidden rounded-frame border border-line-invert bg-white/[0.03] p-2.5 backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] hover:-translate-y-2 hover:border-brass/35 hover:bg-white/[0.055] hover:shadow-[0_40px_80px_-44px_rgba(0,0,0,0.95)] ${block.offset}`}
    >
      <div className="relative overflow-hidden rounded-[calc(var(--radius-frame)-8px)]">
        <SmartImage
          src={block.image.src}
          alt={block.image.alt}
          className="aspect-16/11"
          imgClassName="duotone transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
          label="Editorial healthcare photography"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(8,21,15,0.06) 0%, rgba(8,21,15,0.62) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{
            background:
              "linear-gradient(160deg, color-mix(in oklab, var(--color-moss) 55%, transparent) 0%, transparent 60%)",
          }}
        />

        {/* Brass numeral, set large in the display face */}
        <span className="absolute left-4 top-3 font-display text-[34px] leading-none text-brass/85">
          {block.index}
        </span>

        <span className="absolute bottom-4 left-4 grid size-9 place-items-center rounded-full border border-white/20 bg-ink/40 backdrop-blur-md transition-colors duration-[var(--dur-base)] group-hover:border-brass/50">
          <Icon className="size-[15px] text-brass-200" strokeWidth={1.5} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-3 pt-6">
        <h3 className="font-display text-display-md text-text-invert">{block.title}</h3>
        <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-pretty text-muted-invert">
          {block.copy}
        </p>

        <span className="relative mt-7 block h-px w-full bg-line-invert">
          <span className="absolute inset-y-0 left-0 w-0 bg-brass/70 transition-[width] duration-[620ms] ease-[var(--ease-out-expo)] group-hover:w-full" />
        </span>

        <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-muted-invert transition-colors duration-[var(--dur-fast)] group-hover:text-brass-200">
          Learn more
          <ArrowUpRight className="size-[14px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
