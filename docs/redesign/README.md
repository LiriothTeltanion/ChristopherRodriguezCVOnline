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

## Round 3 · deeper landing from LinkedIn (2026-12-11)

Four new sections built from what Christopher publishes on his LinkedIn profile and posts, reviewed on 2026-12-11:

- **Who it is for:** professionals, hospitality and customer service, baristas, newcomers starting from zero and travelers.
- **How the lessons work:** his six-step method (diagnostic, personalized plan, grammar through conversation, speaking and listening, role-plays, feedback) and the A1–C2 level ladder.
- **Credentials:** Bachelor's Degree in Education (Universidad de Los Andes, 1992–1997), North Carolina ESL K‑12 license (2002), the four Randolph County elementary schools, languages and his work beyond the classroom, plus a LinkedIn block with rounded follower and connection counts and the review date.
- **Frequently asked questions:** native `<details>` elements, keyboard and screen-reader friendly with no script.

All of this lives in `src/data/linkedinProfile.ts`: update the text in both languages and `linkedinLastReviewed` when the profile changes. Two new illustrations (café study table, credentials flat-lay) follow the same rule as before: no people.

## Round 4 · portfolio depth (2026-12-11)

- **Hero:** a glass stats row (28+ years, 3 countries, number of bootcamps, A1–C2) replaces the second hero paragraph, which already appears in About and Currently Teaching, so the calls to action and stats fit in the first screen.
- **Trust strip:** the institutions in Christopher's verified history and a link to his public Survival English WhatsApp channel. Testimonials appear automatically once real, attributed ones are added to `src/data/portfolio.ts`.
- **Programs:** four bootcamps, adding English for Baristas and Business English, each with the slogan Christopher uses for it.
- **Motto ribbon:** a slow band with those slogans, still under reduced motion.
- **Selected work:** five chapters (Survival English, North Carolina ESL, the Táchira pilot program, university ESP, author and narrator) with large photographs.

No outcome metrics or testimonials are shown because none have been published.
