import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { brand, primaryNav } from "../lib/brand";
import { DUR, EASE_OUT_EXPO } from "../lib/motion";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { Logo } from "./ui/Logo";

/**
 * Transparent at rest; on scroll it contracts into a floating bone capsule
 * with a blurred, softly bordered surface.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 28));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay: 0.12 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-[padding] duration-[650ms] ease-[var(--ease-out-expo)] ${
            scrolled ? "pt-3" : "pt-0"
          }`}
        >
          <Container>
            <div
              className={`transition-[background-color,border-color,box-shadow,border-radius,padding] duration-[650ms] ease-[var(--ease-out-expo)] ${
                scrolled
                  ? "rounded-pill border border-line bg-bone/85 px-5 shadow-capsule backdrop-blur-xl backdrop-saturate-150 md:px-6"
                  : "rounded-none border border-transparent bg-transparent px-0"
              }`}
            >
              <nav
                className={`flex items-center justify-between transition-[height] duration-[650ms] ease-[var(--ease-out-expo)] ${
                  scrolled ? "h-[62px]" : "h-header"
                }`}
                aria-label="Primary"
              >
                <Logo />

                {/* Desktop navigation */}
                <ul className="hidden items-center gap-8 lg:flex">
                  {primaryNav.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="group relative inline-flex items-center gap-1.5 py-2 text-[13px] font-medium tracking-[-0.005em] text-muted transition-colors duration-[var(--dur-fast)] hover:text-ink"
                      >
                        <span className="size-[3px] scale-0 rounded-full bg-brass transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:scale-100" />
                        {item.label}
                        <span className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-brass to-moss transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 md:gap-4">
                  <a
                    href="#contact"
                    className="hidden text-[13px] font-medium text-muted transition-colors duration-[var(--dur-fast)] hover:text-ink md:inline-block"
                  >
                    Contact
                  </a>
                  <span className="hidden h-4 w-px bg-line-strong lg:block" />
                  {/* Wrapper owns the responsive display so it never collides
                      with the button's own `inline-flex`. */}
                  <span className="hidden sm:block">
                    <Button href="#consultation">Book a Consultation</Button>
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={open}
                    className="grid size-11 place-items-center rounded-full border border-line-strong bg-surface/60 text-ink backdrop-blur-sm transition-colors duration-[var(--dur-fast)] hover:border-brass/50 hover:text-moss lg:hidden"
                  >
                    <Menu className="size-[18px]" strokeWidth={1.6} />
                  </button>
                </div>
              </nav>
            </div>
          </Container>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] lg:hidden"
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={{ duration: DUR.base }}
            onClick={onClose}
          />

          <motion.div
            className="grain absolute inset-x-0 top-0 overflow-hidden rounded-b-frame-lg border-b border-line bg-bone pb-10 pt-5 shadow-frame"
            variants={{ hidden: { y: "-100%" }, visible: { y: "0%" } }}
            transition={{ duration: 0.64, ease: EASE_OUT_EXPO }}
          >
            <Container>
              <div className="flex h-[52px] items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close menu"
                  className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-[var(--dur-fast)] hover:border-brass/50 hover:text-moss"
                >
                  <X className="size-[18px]" strokeWidth={1.6} />
                </button>
              </div>

              <motion.ul
                className="mt-8 flex flex-col"
                variants={{ visible: { transition: { staggerChildren: 0.055, delayChildren: 0.14 } } }}
              >
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
                    }}
                    className="border-b border-line/70 last:border-b-0"
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline justify-between py-4 font-display text-[30px] tracking-[-0.02em] text-ink transition-colors duration-[var(--dur-fast)] hover:text-moss"
                    >
                      {item.label}
                      <span className="micro text-brass">{String(i + 1).padStart(2, "0")}</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="mt-8 flex flex-col gap-3"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0, transition: { delay: 0.36, duration: 0.5, ease: EASE_OUT_EXPO } },
                }}
              >
                <Button href="#consultation" size="lg" className="w-full">
                  Book a Consultation
                </Button>
                <a
                  href={`tel:${brand.phone.replace(/[^\d]/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 py-2 text-[13px] font-medium text-muted"
                >
                  <Phone className="size-[14px] text-brass" strokeWidth={1.7} />
                  {brand.phone}
                </a>
              </motion.div>
            </Container>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
