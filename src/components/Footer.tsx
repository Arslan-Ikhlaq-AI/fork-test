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
      className="grain relative isolate overflow-hidden border-t border-line-invert bg-ink pt-[clamp(4rem,7vw,6rem)] text-text-invert"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-1/2 size-[50rem] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-moss) 26%, transparent) 0%, transparent 68%)",
        }}
      />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-7 max-w-[22rem] text-[14px] leading-[1.75] text-pretty text-muted-invert">
              {brand.tagline} for U.S. healthcare practices — built around how your practice
              actually works.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`tel:${brand.phone.replace(/[^\d]/g, "")}`}
                className="inline-flex w-fit items-center gap-2.5 text-[13.5px] text-text-invert/85 transition-colors duration-[var(--dur-fast)] hover:text-brass-200"
              >
                <Phone className="size-[14px] text-brass" strokeWidth={1.7} />
                {brand.phone}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex w-fit items-center gap-2.5 text-[13.5px] text-text-invert/85 transition-colors duration-[var(--dur-fast)] hover:text-brass-200"
              >
                <Mail className="size-[14px] text-brass" strokeWidth={1.7} />
                {brand.email}
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {COLUMNS.map((col, i) => (
              <Reveal key={col.title} delay={0.06 * (i + 1)}>
                <h4 className="micro text-brass">{col.title}</h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="group relative inline-block text-[13.5px] text-muted-invert transition-colors duration-[var(--dur-fast)] hover:text-text-invert"
                      >
                        {link}
                        <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brass/70 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24} className="lg:col-span-3">
            <div
              id="consultation"
              className="rounded-frame border border-line-invert bg-white/[0.035] p-6 backdrop-blur-sm"
            >
              <p className="font-display text-[27px] leading-[1.14] tracking-[-0.018em] text-text-invert">
                Let's talk about <span className="italic text-brass-200">your practice.</span>
              </p>
              <a
                href="#consultation"
                className="group mt-6 inline-flex items-center gap-2 rounded-pill bg-bone px-5 py-3 text-[12.5px] font-semibold text-ink transition-[transform,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-20px_rgba(0,0,0,0.85)]"
              >
                Book a Consultation
                <ArrowUpRight className="size-[14px] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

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

      {/* Oversized ghost wordmark, bled to the page edges and cropped at the
          baseline. `textLength` forces an exact fit, so it lands identically
          whether or not the display face has loaded. */}
      <div aria-hidden="true" className="relative z-0 select-none overflow-hidden">
        <svg
          viewBox="0 0 1000 118"
          className="block h-auto w-full"
          role="presentation"
          focusable="false"
        >
          <text
            x="500"
            y="112"
            textAnchor="middle"
            textLength="980"
            lengthAdjust="spacingAndGlyphs"
            fontSize="140"
            fill="var(--color-text-invert)"
            fillOpacity="0.05"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Axis Health Partners
          </text>
        </svg>
      </div>
    </footer>
  );
}
