import { motion } from "framer-motion";
import { EASE_OUT_EXPO, inView } from "../lib/motion";
import { Container } from "./ui/Container";

const CAPABILITIES = [
  "Medical Billing",
  "Medical Coding",
  "Claims Management",
  "Denial Management",
  "A/R Management",
];

/**
 * A quiet band between the hero and the first content section: a label, then
 * the capability set laid out on a ruled grid. Typography only — no logos,
 * no numbers.
 */
export function TrustStrip() {
  return (
    <section className="relative z-10 border-y border-line bg-bone-200/60">
      <Container>
        <div className="grid gap-8 py-11 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-3 lg:border-r lg:border-line lg:py-8 lg:pr-8"
          >
            <p className="micro text-brass">Capabilities</p>
            <p className="mt-2.5 max-w-[15rem] text-[14px] font-medium leading-[1.5] tracking-[-0.005em] text-ink">
              Built for modern healthcare practices
            </p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } } }}
            className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5 lg:gap-0"
          >
            {CAPABILITIES.map((item, i) => (
              <motion.li
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
                }}
                className="group cursor-default lg:border-r lg:border-line lg:px-6 lg:py-8 lg:last:border-r-0 lg:first:pl-8"
              >
                <span className="micro block text-faint transition-colors duration-[var(--dur-fast)] group-hover:text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 block text-[13.5px] font-medium leading-snug tracking-[-0.005em] text-ink/85 transition-colors duration-[var(--dur-fast)] group-hover:text-moss">
                  {item}
                </span>
                <span className="mt-2.5 block h-px w-6 bg-line-strong transition-[width,background-color] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:w-full group-hover:bg-brass/60" />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
