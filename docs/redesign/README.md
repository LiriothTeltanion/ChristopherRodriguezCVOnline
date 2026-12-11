# American redesign — before and after

Side-by-side captures of the portfolio before (v1.1.0) and after the
"Liberty classroom" redesign. Every image was taken from the real built site
(`vite build` + `vite preview`) in Microsoft Edge with reduced motion enabled,
using the same viewports and settings for both states.

| File                                | View                                     |
| ----------------------------------- | ---------------------------------------- |
| `compare-desktop-en-light-top.jpg`  | Desktop 1440 × 900, English, light theme |
| `compare-desktop-es-dark-top.jpg`   | Desktop 1440 × 900, Spanish, dark theme  |
| `compare-mobile-en-light-top.jpg`   | Mobile 390 × 844, English, light theme   |
| `compare-mobile-es-light-top.jpg`   | Mobile 390 × 844, Spanish, light theme   |
| `compare-desktop-en-light-full.jpg` | Full page, desktop, English              |
| `compare-mobile-es-light-full.jpg`  | Full page, mobile, Spanish               |

## What changed

- Restrained American palette (Old Glory navy and red on paper white) with a
  serif display face (Fraunces) for headings and Inter for text, both
  self-hosted through Fontsource, so no third-party font requests.
- New hero: a stylized flag and an illustrated profile card built in SVG/CSS
  from the real profile data. No photos of Christopher were generated or
  altered.
- One career-journey timeline with year ranges derived from the role data,
  current roles first, then previous experience.
- Shared section heading (starred eyebrow, serif title, red/navy rule), navy
  bands for the ecosystem, contact and footer, and flag ribbons on cards.
- The accent picker keeps three options; the former teal default became
  "Liberty navy".

Unchanged: role data and `displayOrder`, the metric verification gate,
English as the default language with full Spanish parity, light/dark themes,
keyboard and screen-reader behavior, and reduced-motion support.

## Round 2 · premium landing (2026-12-11)

Captures in `round-2/` compare the live round-1 site (left) with the premium version (right), taken with the same viewport, theme and reduced-motion settings.

- **Photographic hero:** a large editorial flag photo behind a navy veil, with a slow parallax drift that turns off under reduced motion.
- **Editorial photo bands** between chapters (library, travel, lesson plans) and photos in "Currently Teaching" and "Start learning".
- **English programs:** Conversational Bootcamp and Executive Voice Bootcamp, with the levels, format and focus areas exactly as Christopher announces them on LinkedIn. Each card links to WhatsApp with a prefilled message.
- **Start learning:** three steps to begin, WhatsApp and email calls to action, and a LinkedIn follow block.
- **Scroll reveals:** section headings and cards fade in once as they enter the viewport.
- **Fix:** the LinkedIn link pointed to a profile URL that no longer exists; it now uses the current one.

All photographs are AI-generated illustrations of places and objects. None of them depicts Christopher or any other real person. Program details live in `src/data/programs.ts` and photos in `src/data/editorialImages.ts`, so both are easy to update.
