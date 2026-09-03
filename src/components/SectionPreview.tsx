import { motion } from "framer-motion";
import { ArrowUpRight, FileText, RotateCcw, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { images } from "../lib/brand";
import { EASE_OUT_EXPO, inView } from "../lib/motion";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SmartImage } from "./ui/SmartImage";

type Block = {
  index: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
};

const BLOCKS: Block[] = [
  {
    index: "01",
    title: "Medical Billing",
    copy: "Clean claims, submitted on time, tracked from charge entry to payment.",
    icon: FileText,
    image: images.billing,
  },
  {
    index: "02",
    title: "Denial Management",
    copy: "Every denial worked to root cause, appealed quickly, and prevented next time.",
    icon: RotateCcw,
    image: images.denials,
  },
  {
    index: "03",
    title: "Revenue Cycle Support",
    copy: "A team that sits alongside your practice, from eligibility through collections.",
    icon: Stethoscope,
    image: images.revenue,
  },
];

/**
 * Preview of how the visual system continues below the hero — the palette
 * inverts to midnight and the cards become glass.
 */
export function SectionPreview() {
  return (
    <section
      id="services"
      className="grain relative isolate overflow-hidden bg-ink py-[var(--section-y)] text-text-invert"
    >
      {/* Ivory → midnight transition, plus a slow teal glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-x-0 top-0 h-56"
          style={{ background: "linear-gradient(180deg, #0e1c2a 0%, transparent 100%)" }}
        />
        <div
          className="grid-lines absolute inset-0 mask-fade-edges"
          style={
            { "--grid-color": "rgba(247,244,238,0.038)", "--grid-size": "92px" } as React.CSSProperties
          }
        />
        <motion.div
          className="absolute -top-40 left-1/2 size-[52rem] -translate-x-1/2 rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-accent) 34%, transparent) 0%, transparent 66%)",
          }}
          animate={{ opacity: [0.5, 0.75, 0.5], scale: [1, 1.07, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container className="relative z-10">
        {/* -------------------------------------------------------- HEADING */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[34rem]">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-accent-400 to-transparent" />
                <span className="eyebrow text-accent-400">What we handle</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-display-lg text-text-invert">
                Your Revenue Cycle.
                <span className="block italic text-accent-200">Handled With Care.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="lg:max-w-[22rem] lg:pb-2">
            <p className="text-[15px] leading-[1.75] text-pretty text-muted-invert">
              One team across billing, coding and collections — so nothing falls between the
              gaps in your practice.
            </p>
          </Reveal>
        </div>

        {/* --------------------------------------------------------- BLOCKS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6"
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
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_OUT_EXPO } },
      }}
      className="group relative flex flex-col overflow-hidden rounded-frame border border-line-invert bg-white/[0.035] p-2.5 backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-accent-400/35 hover:bg-white/[0.06] hover:shadow-[0_36px_70px_-40px_rgba(0,0,0,0.9)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-[calc(var(--radius-frame)-8px)]">
        <SmartImage
          src={block.image.src}
          alt={block.image.alt}
          className="aspect-16/11"
          imgClassName="transition-transform duration-[1100ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
          label="Editorial healthcare photography"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,22,34,0.05) 0%, rgba(11,22,34,0.55) 100%)",
          }}
        />
        <span className="eyebrow absolute left-4 top-4 text-white/70">{block.index}</span>
        <span className="absolute bottom-4 left-4 grid size-9 place-items-center rounded-full border border-white/25 bg-ink/45 backdrop-blur-md">
          <Icon className="size-[15px] text-accent-200" strokeWidth={1.6} />
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col px-4 pb-3 pt-6">
        <h3 className="font-display text-display-sm text-text-invert">{block.title}</h3>
        <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-pretty text-muted-invert">
          {block.copy}
        </p>

        <span className="mt-6 h-px w-full bg-line-invert" />

        <span className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-semibold text-muted-invert transition-colors duration-[var(--dur-fast)] group-hover:text-accent-200">
          Learn more
          <ArrowUpRight className="size-[14px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
