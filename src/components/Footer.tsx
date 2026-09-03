import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { brand } from "../lib/brand";
import { Container } from "./ui/Container";
import { Logo } from "./ui/Logo";
import { Reveal } from "./ui/Reveal";

const COLUMNS = [
  {
    title: "Services",
    links: ["Medical Billing", "Medical Coding", "Denial Management", "A/R Management"],
  },
  { title: "Company", links: ["About", "Why Us", "Specialties", "Careers"] },
  { title: "Resources", links: ["Insights", "Guides", "FAQ", "Support"] },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="grain relative isolate overflow-hidden border-t border-line-invert bg-[#070f19] pt-[clamp(3.5rem,6vw,5.5rem)] text-text-invert"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 size-[46rem] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-accent) 24%, transparent) 0%, transparent 68%)",
        }}
      />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <Reveal className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-[22rem] text-[14px] leading-[1.75] text-pretty text-muted-invert">
              {brand.tagline} for U.S. healthcare practices — built around how your practice
              actually works.
            </p>
            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={`tel:${brand.phone.replace(/[^\d]/g, "")}`}
                className="group inline-flex w-fit items-center gap-2.5 text-[13.5px] text-text-invert/85 transition-colors duration-[var(--dur-fast)] hover:text-accent-200"
              >
                <Phone className="size-[14px] text-accent-400" strokeWidth={1.7} />
                {brand.phone}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="group inline-flex w-fit items-center gap-2.5 text-[13.5px] text-text-invert/85 transition-colors duration-[var(--dur-fast)] hover:text-accent-200"
              >
                <Mail className="size-[14px] text-accent-400" strokeWidth={1.7} />
                {brand.email}
              </a>
            </div>
          </Reveal>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {COLUMNS.map((col, i) => (
              <Reveal key={col.title} delay={0.06 * (i + 1)}>
                <h4 className="eyebrow text-faint">{col.title}</h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="group relative inline-block text-[13.5px] text-muted-invert transition-colors duration-[var(--dur-fast)] hover:text-text-invert"
                      >
                        {link}
                        <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-400/70 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* CTA */}
          <Reveal delay={0.24} className="lg:col-span-3">
            <div id="consultation" className="rounded-frame border border-line-invert bg-white/[0.04] p-6 backdrop-blur-sm">
              <p className="font-display text-[26px] leading-[1.15] tracking-[-0.015em] text-text-invert">
                Let's talk about <span className="italic text-accent-200">your practice.</span>
              </p>
              <a
                href="#consultation"
                className="group mt-6 inline-flex items-center gap-2 rounded-pill bg-ivory px-5 py-3 text-[13px] font-semibold text-ink transition-[transform,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]"
              >
                Book a Consultation
                <ArrowUpRight className="size-[14px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-line-invert py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-faint">
            © {brand.year} {brand.nameFull}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[12.5px] text-faint transition-colors duration-[var(--dur-fast)] hover:text-text-invert"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
