/**
 * BRAND + CONTENT CONFIG
 * ----------------------------------------------------------------------------
 * Company name, navigation and imagery live here so the concept can be
 * re-branded without touching a single component.
 */

export const brand = {
  name: "Axis",
  nameFull: "Axis Health Partners",
  tagline: "Medical Billing & Revenue Cycle Management",
  year: 2026,
  phone: "(212) 555-0148",
  email: "hello@axishealthpartners.com",
} as const;

export const primaryNav = [
  { label: "Services", href: "#services" },
  { label: "Specialties", href: "#specialties" },
  { label: "Why Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Resources", href: "#resources" },
] as const;

/**
 * PHOTOGRAPHY
 * ----------------------------------------------------------------------------
 * Placeholder editorial healthcare photography (Unsplash CDN). Swap `src` for
 * your own licensed shots before launch — nothing else needs to change.
 * If a URL fails to load, <SmartImage> renders a designed fallback panel
 * instead of a broken image, so the layout never collapses.
 */
export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1400&q=80",
    alt: "A physician in a modern American medical practice",
  },
  billing: {
    src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=80",
    alt: "A clinician reviewing patient records with a colleague",
  },
  denials: {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    alt: "Detail of a clinical workspace in a private practice",
  },
  revenue: {
    src: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80",
    alt: "A medical team collaborating in a professional environment",
  },
  /** Secondary hero inset — overlaps the main frame's lower-left corner. */
  heroInset: {
    src: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    alt: "A physician speaking with a patient",
  },
} as const;

/** Three short qualitative marks under the hero CTAs. No statistics, no logos. */
export const heroMarks = [
  "U.S.-based team",
  "Specialty-specific coders",
  "Practice-owned data",
] as const;
