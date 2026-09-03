import { motion } from "framer-motion";
import { inView } from "../lib/motion";
import { Container } from "./ui/Container";

const CAPABILITIES = [
  "Medical Billing",
  "Medical Coding",
  "Claims Management",
  "Denial Management",
  "A/R Management",
];

/**
 * A quiet horizontal band between the hero and the first content section.
 * Typography only — no logos, no numbers.
 */
export function TrustStrip() {
  return (
    <section className="relative z-10 border-y border-line bg-ivory-200/55">
      <Container>
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:gap-14 lg:py-9">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.55 }}
            className="shrink-0 text-[13px] font-medium tracking-[-0.005em] text-muted lg:max-w-[16rem]"
          >
            <span className="mr-2 inline-block size-1.5 translate-y-[-1px] rounded-full bg-accent align-middle" />
            Built for modern healthcare practices
          </motion.p>

          <span aria-hidden="true" className="hidden h-9 w-px bg-line lg:block" />

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
            className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-10 lg:flex-1 lg:justify-between"
          >
            {CAPABILITIES.map((item) => (
              <motion.li
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="group cursor-default text-[13.5px] font-medium tracking-[-0.005em] text-ink/80 transition-colors duration-[var(--dur-fast)] hover:text-accent"
              >
                {item}
                <span className="mt-1.5 block h-px w-0 bg-accent/60 transition-[width] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:w-full" />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
