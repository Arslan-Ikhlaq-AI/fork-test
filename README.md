# Axis Health Partners — Homepage Visual Concept

A first visual UI concept for a U.S. medical billing / revenue cycle management
company. **This is a design concept, not the full website** — it contains only the
header, hero, trust strip, one preview section, and the footer.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

`npm run build` type-checks and produces a production bundle in `dist/`.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide.
Nothing else is installed.

---

## Where to change things

| What | File |
| --- | --- |
| **All brand colors, type scale, radii, shadows, spacing** | `src/styles/theme.css` |
| Animation timings and easings | `src/lib/motion.ts` + `:root` in `theme.css` |
| Company name, nav items, contact details, photography URLs | `src/lib/brand.ts` |

`src/styles/theme.css` is a Tailwind v4 `@theme` block, so every token is
automatically a utility — change `--color-accent` and `text-accent`,
`bg-accent`, `border-accent` all move with it. Re-skinning the whole concept is a
one-file edit.

### Photography

`src/lib/brand.ts` → `images`. The concept ships with placeholder editorial
healthcare photography from the Unsplash CDN; swap the `src` values for your own
licensed shots before launch.

If an image URL fails to load (offline, blocked network, expired link),
`SmartImage` renders a designed navy/teal panel instead of a broken image, so the
composition never collapses.

---

## Design system

**Color** — deep navy/midnight as the primary, warm ivory as the ground, a single
deep teal accent used sparingly, and a whisper of brass in hairlines to keep the
ivory warm rather than grey. The page runs light (hero, trust strip) then inverts
to midnight (preview section, footer).

**Type** — *Instrument Serif* for editorial display, *Manrope* for everything
else. Both load from Google Fonts with Georgia / system-ui fallbacks. Headline
lines are set large but tightly tracked, with the third line in italic.

**Motion** — one shared timing system in `src/lib/motion.ts`. Transform + opacity
only. The load sequence runs header → eyebrow → headline (line-by-line out of a
mask) → copy → CTAs, with the hero image revealed by a clip-path wipe over a
slow scale-down. Scroll adds parallax on the hero image, staggered section
reveals, and hover micro-interactions on buttons, nav links and cards.
`MotionConfig reducedMotion="user"` honours the OS reduced-motion setting.

**Background** — two very slow drifting radial glows, a hairline grid masked at
the edges, and a fine SVG grain. Deliberately near-invisible.

---

## Components

```
src/components/
  Navbar.tsx           header + full-screen mobile sheet
  Hero.tsx             the centrepiece
  TrustStrip.tsx       capability band below the hero
  SectionPreview.tsx   "Your Revenue Cycle. Handled With Care."
  Footer.tsx
  ui/                  Button · Container · Logo · Reveal · SmartImage · AmbientBackground
```

Verified at **1440px**, **768px** and **390px**. Mobile is re-laid-out, not
shrunk: single column, image below the text, hamburger sheet, stacked CTAs.
