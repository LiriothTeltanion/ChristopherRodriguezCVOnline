<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/christopherrodriguezcvonline-banner.svg">
    <img src="./assets/readme/christopherrodriguezcvonline-banner-animated.svg" width="100%" alt="Christopher Rodríguez banner: English and Spanish speech bubbles with a teacher's red underline and a gold star, for a bilingual English educator portfolio">
  </picture>
</p>

# Christopher Rodríguez — Portfolio & Online CV

Bilingual (English/Spanish) professional portfolio for **Christopher Rodríguez** (Jack Christopher Rodríguez Belandria), an English educator, ESL specialist, curriculum designer and published author. Built as a fully static single-page application with React, TypeScript and Vite.

**Live portfolio:** [liriothteltanion.github.io/ChristopherRodriguezCVOnline](https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/) · **Current version:** `1.4.0` · [Changelog](CHANGELOG.md)

Version 1.4.0 (released 2026-12-13) opens with a full-width photograph and a three-goal program finder, presents **four online bootcamps**, and adds sections for who the lessons are for, the six-step teaching method, credentials, selected work, books and frequently asked questions. English and Spanish each have their own shareable URL: the bare URL is English and [`?lang=es`](https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/?lang=es) is Spanish.

[![CI](https://img.shields.io/github/actions/workflow/status/LiriothTeltanion/ChristopherRodriguezCVOnline/deploy.yml?branch=main&label=CI&logo=githubactions&logoColor=white)](https://github.com/LiriothTeltanion/ChristopherRodriguezCVOnline/actions/workflows/deploy.yml)
[![Live](https://img.shields.io/badge/live-open%20the%20site-0e7490?logo=googlechrome&logoColor=white)](https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/)
[![Version](https://img.shields.io/github/package-json/v/LiriothTeltanion/ChristopherRodriguezCVOnline?label=version&logo=npm&color=2563eb)](package.json)
[![Repository size](https://img.shields.io/github/repo-size/LiriothTeltanion/ChristopherRodriguezCVOnline?label=repo%20size&logo=github&color=7c3aed)](https://github.com/LiriothTeltanion/ChristopherRodriguezCVOnline)
[![Last commit](https://img.shields.io/github/last-commit/LiriothTeltanion/ChristopherRodriguezCVOnline?logo=git&logoColor=white&color=ea580c)](https://github.com/LiriothTeltanion/ChristopherRodriguezCVOnline/commits/main)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-0891B2?logo=tailwindcss&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%C2%B7%20ES-be185d?logo=googletranslate&logoColor=white)

## Client project at a glance

|                       |                                                                                                                                                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Client need**       | One professional site that presents an English educator's three concurrent teaching roles, his programs, international experience and services to students and institutions in English and Spanish.                                                               |
| **What I delivered**  | Design and build of a bilingual single-page portfolio with a goal-based program finder, light/dark themes, an accent-colour picker, keyboard and screen-reader support, a claim-verification layer for every figure, per-language URLs and GitHub Pages delivery. |
| **Built with**        | React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, self-hosted Fraunces and Inter fonts, ESLint and Prettier.                                                                                                                                             |
| **Content ownership** | Biography, roles, programs and books belong to Christopher Rodríguez; the site code is my work. Editorial photographs are AI-generated scenes of places and objects and show no real person.                                                                      |
| **Checks** | 12 automated tests, a public metadata check, type checking and a production build before each deployment. |
| **Limits** | The site has no backend. Two figures from the CV still need confirmation and are [listed below](#facts-still-requiring-confirmation). |

## See it in action

<a href="https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/site-demo-still.jpg">
    <img src="docs/media/site-demo.gif" width="100%" alt="Eleven-second tour of the site: color themes, dark mode, the program finder, the programs and the switch to Spanish">
  </picture>
</a>

Recorded on the live site on 27 December 2026.

## Screenshots

Taken from the live GitHub Pages site on 2026-12-16 (version 1.4.0) in a cloud Chromium browser: desktop at 1280 px wide, mobile at 500 px wide, with the browser scrollbars cropped. The files live in [`docs/screenshots/2026-12-16/`](docs/screenshots/2026-12-16/).

| English · light theme · desktop                                                                                                                                                                       | Spanish · dark theme · desktop                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="./docs/screenshots/2026-12-16/desktop-en-light-hero.jpg" alt="English desktop hero in the light theme: headline, Find your program button and the profile card with three current roles" /> | <img src="./docs/screenshots/2026-12-16/desktop-es-dark-hero.jpg" alt="Spanish desktop hero in the dark theme with the same layout and the profile card" />                              |
| **Program finder · English · desktop**                                                                                                                                                                | **Spanish · dark theme · mobile**                                                                                                                                                        |
| <img src="./docs/screenshots/2026-12-16/desktop-en-light-program-finder.jpg" alt="Program finder with three learning goals on the left and the matching Conversational Bootcamp card on the right" /> | <img src="./docs/screenshots/2026-12-16/mobile-es-dark-hero.jpg" width="260" alt="Spanish mobile hero in the dark theme with the menu button and the profile card below the headline" /> |

## Current professional status

Christopher holds three simultaneous, active roles, each modeled explicitly in the data layer:

1. **Online English Teacher at IMMERSION** — remote, since March 2026.
2. **English Teacher, Continuing Education Division at UNET** — San Cristóbal, Venezuela, since 2022 (adult Level 4).
3. **Founder & English Instructor at Survival English** — his independent venture, since about 2010 (confirmed by Christopher on 2026-12-11).

All three are marked `current: true` with a manually controlled `displayOrder` (see [`src/data/currentRoles.ts`](src/data/currentRoles.ts)) so Survival English's earlier start date (2010) never causes it to sort above IMMERSION's — order is deliberate, not date-derived.

## Release visuals and product tour

These visuals are generated by `npm run capture:visuals` from the real application with public portfolio content; they also feed the social card. The current set was generated on 2026-12-12 with release 1.3.0, before the 1.4.0 sections were added, so the hero matches the live site and the newer sections appear only in the screenshots above. The animated tour cycles through the English desktop hero, current teaching roles and Spanish mobile experience; readers who prefer reduced motion receive the static desktop capture.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./public/images/portfolio-desktop.jpg" />
  <img src="./public/images/portfolio-tour.svg" width="100%" alt="Three-scene tour of Christopher Rodríguez's real bilingual portfolio: English desktop hero, current teaching roles and Spanish mobile layout" />
</picture>

| Desktop interface                                                                                                                                             | Spanish mobile interface                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="./public/images/portfolio-desktop.jpg" alt="Christopher Rodríguez portfolio English desktop hero with the photographic Liberty classroom design" /> | <img src="./public/images/portfolio-mobile.jpg" alt="Christopher Rodríguez portfolio Spanish mobile hero with responsive controls" /> |

[Open the current-teaching capture](./public/images/portfolio-current-teaching.jpg) · [Open the 1280 × 640 social card](./public/images/christopher-portfolio-social-preview.png)

## Features

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/sections/lesson-method-still.svg" /><img src="./assets/readme/sections/lesson-method.svg" width="100%" alt="Two conversation cards, a notebook and a set of ascending CEFR steps illustrate choosing a learning path." /></picture>

- **Portfolio in one page** (order as rendered in [`src/App.tsx`](src/App.tsx)): photographic hero → program finder and "start learning" steps → trust strip of institutions → about → currently teaching (3 active roles) → who the lessons are for → six-step method with the CEFR A1–C2 ladder → motto band → selected work → books on Amazon → professional ecosystem → experience timeline → international experience → credentials → Survival English → services → teaching philosophy → stats → FAQ → contact.
- **Program finder**: three learning goals (everyday conversation, work and business, travel) each point to one of four bootcamps (Conversational, Executive Voice, English for Baristas, Business English). Every program card and the finder open WhatsApp with a prefilled message that the visitor still sends themselves. Program details live in [`src/data/programs.ts`](src/data/programs.ts).
- **Bilingual (EN/ES)**: every user-facing string has an English and Spanish version. A `?lang=es` URL parameter wins, then the stored choice in `localStorage`, then the browser language; English stays the default. The address bar follows the active language without a reload, and the canonical link, `og:url` and `hreflang` alternates point at the matching URL. Screen readers are notified of language changes via an `aria-live` region.
- **Light/dark theme + accent color picker**: light/dark respects `prefers-color-scheme` on first visit. Independently, an accent color picker (Liberty navy default / golden / blue) in the header lets visitors swap the whole site's accent palette; both preferences persist in `localStorage`. See `src/hooks/useTheme.ts` and `src/hooks/useColorTheme.ts`.
- **Country flags**: small inline SVG flags (`src/components/icons/FlagIcons.tsx`) mark each role/timeline entry's country and the International Experience cards. Rendered as SVG rather than Unicode flag emoji because Windows (Segoe UI Emoji) shows flag emoji as plain two-letter codes instead of flags.
- **Content integrity system**: every claim carries a `verification` / `sourceStatus` tag (`userConfirmed`, `cvReported`, `institutionWebsite`, `verificationRecommended`). The `SHOW_UNVERIFIED_METRICS` flag in [`src/data/metrics.ts`](src/data/metrics.ts) keeps any future unverified statistic out of the headline stat counters without deleting the underlying data.
- **IMMERSION safety guardrails**: the school's public institutional description is rendered in a clearly labeled, collapsible "About IMMERSION" block with a mandatory attribution note directly beneath it (not hidden in a tooltip), making clear it describes the school's general offering, not Christopher's personal duties.
- **Accessible by default**: skip link, semantic landmarks, keyboard-operable expand/collapse (`aria-expanded`/`aria-controls`), visible focus rings, `aria-current` on nav, decorative icons marked `aria-hidden`, external links use `target="_blank" rel="noopener noreferrer"` with accessible labels, and full `prefers-reduced-motion` support (the active-status pulse animation and all Framer Motion entrance animations are disabled).
- **No backend, no database, no router**: fully static; navigation is anchor-based with `IntersectionObserver` highlighting the active section.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (build tool and dev server)
- [Tailwind CSS 4](https://tailwindcss.com/) + a small custom design-system layer in [`src/styles/globals.css`](src/styles/globals.css) (CSS variables for theming)
- [Framer Motion](https://motion.dev/) for entrance animations (disabled automatically under reduced motion via `MotionConfig reducedMotion="user"`)
- [Fontsource](https://fontsource.org/) variable fonts (Fraunces for headings, Inter for text), served from the site itself with their licenses in [`src/assets/fonts/`](src/assets/fonts/), so no third-party font requests
- [Lucide React](https://lucide.dev/) for icons
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) for linting/formatting

Built with AI-assisted tooling; I reviewed, tested and can explain every change.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Available scripts

| Command                   | Description                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `npm run dev`             | Start the Vite dev server                                                                             |
| `npm run build`           | Type-check (`tsc -b`) and build the production bundle to `dist/`                                      |
| `npm run preview`         | Preview the production build locally                                                                  |
| `npm run lint`            | Run ESLint over the whole project                                                                     |
| `npm run typecheck`       | Run the TypeScript project build without emitting app assets                                          |
| `npm test`                | Verify public URLs, JSON-LD, manifest and visual asset contracts, then the EN/ES content parity tests |
| `npm run capture:visuals` | Rebuild real desktop/mobile captures and social visuals                                               |
| `npm run format`          | Format the codebase with Prettier                                                                     |

## Project structure

```
src/
  components/     UI components (Header, Hero, HeroVisual, StartLearningSection,
                  ProgramFinder, TrustStrip, AboutSection, CurrentTeachingSection,
                  CurrentRoleCard, AudienceSection, MethodSection, MottoMarquee,
                  PortfolioSection, BooksSection, ProfessionalEcosystem,
                  ExperienceTimeline, InternationalExperience,
                  CredentialsSection, SurvivalEnglishSection, ServicesSection,
                  TeachingPhilosophy, StatsSection, FaqSection, ContactSection,
                  PhotoBand, Reveal, StructuredData, Footer, icons/, ...)
  context/        AppContext (language + theme, shared via React context)
  data/           Content & types: profile, currentRoles, experience,
                  programs, linkedinProfile, portfolio, books, services,
                  institutions, metrics, publications, editorialImages, seo,
                  translations, types
  hooks/          useLanguage, useTheme, useColorTheme, useReducedMotion
  assets/         Self-hosted fonts with licenses, Survival English logo
  styles/         globals.css (design tokens, pulse animation, print styles)
public/
  icons/          Favicon
  images/         Release captures, accessible tour, social preview and
                  editorial/ photographs (900 and 1600 px WebP)
  site.webmanifest, robots.txt, sitemap.xml
docs/
  redesign/       Before/after captures of each redesign round
  screenshots/    Dated captures of the live site used in this README
scripts/
  verify-public-metadata.mjs
tools/visuals/
  capture-portfolio.mjs
```

## How to update the content

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/sections/content-still.svg" /><img src="./assets/readme/sections/content.svg" width="100%" alt="A data table supplies two translated page layouts; the layout source stays separate from the editorial copy." /></picture>

All editable content lives under `src/data/`, with **no JSX changes required** for text edits:

- **Identity / contact**: [`src/data/profile.ts`](src/data/profile.ts) — display name, full name, titles, keywords, WhatsApp/email links, social links (YouTube).
- **Current roles** (IMMERSION, UNET, Survival English): [`src/data/currentRoles.ts`](src/data/currentRoles.ts).
- **Previous experience**: [`src/data/experience.ts`](src/data/experience.ts).
- **IMMERSION institutional context & attribution note, external links (IMMERSION website, Survival English YouTube channel)**: [`src/data/institutions.ts`](src/data/institutions.ts).
- **Programs and the program finder** (four bootcamps, levels, format, focus areas, WhatsApp messages): [`src/data/programs.ts`](src/data/programs.ts) — update `programsLastReviewed` when Christopher changes a program.
- **Audiences, six-step method, CEFR levels, credentials, languages and FAQ**: [`src/data/linkedinProfile.ts`](src/data/linkedinProfile.ts) — sourced from his LinkedIn profile and posts; update `linkedinLastReviewed` after each review.
- **Selected work**: [`src/data/portfolio.ts`](src/data/portfolio.ts). **Books on Amazon**: [`src/data/books.ts`](src/data/books.ts).
- **Editorial photographs** (alt text in both languages, 900 and 1600 px sources): [`src/data/editorialImages.ts`](src/data/editorialImages.ts).
- **Services**: [`src/data/services.ts`](src/data/services.ts).
- **Stats / metrics**: [`src/data/metrics.ts`](src/data/metrics.ts) — toggle `SHOW_UNVERIFIED_METRICS` once a `verificationRecommended` figure is confirmed.
- **Publications**: [`src/data/publications.ts`](src/data/publications.ts).
- **SEO / meta**: [`src/data/seo.ts`](src/data/seo.ts).
- **All other UI chrome copy** (nav, buttons, section titles/subtitles, footer): [`src/data/translations.ts`](src/data/translations.ts).

## Public metadata and visual assets

- The canonical production URL is `https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/` across HTML metadata, JSON-LD, the manifest, robots and sitemap.
- `public/images/christopher-portfolio-social-preview.png` is the 1280 × 640 Open Graph/Twitter image. It is generated from the real interface and kept below 1 MB.
- `public/images/portfolio-desktop.jpg`, `portfolio-mobile.jpg` and `portfolio-current-teaching.jpg` are public-content captures. They contain no accounts, private browser state or unpublished client information.
- `public/images/portfolio-tour.svg` embeds the reviewed captures and stops cycling under `prefers-reduced-motion`.
- `docs/screenshots/<date>/` holds dated captures of the live site for this README. They show only public content and are not served by the site.
- Run `npm run capture:visuals` after a material visual release, inspect every output and then run `npm test`. The capture workflow is documented in [`tools/visuals/README.md`](tools/visuals/README.md).
- Survival English's official social profiles — [YouTube](https://www.youtube.com/@Inglesdesupervivencia/featured), [TikTok](https://www.tiktok.com/@inglesdesupervivencia), [Instagram](https://www.instagram.com/inglesdesupervivencia/) — are set as an array in `institutionLinks["survival-english"]` in `src/data/institutions.ts`. That single array feeds the Survival English card's expanded view, the dedicated Survival English section (primary CTA + "Follow" icon row), the footer icons, and the Person JSON-LD `sameAs`. Add further real profiles the same way once provided; each entry needs a matching icon in `src/components/icons/BrandIcons.tsx` if lucide-react doesn't already export one (it dropped most brand/logo glyphs, so YouTube, TikTok and Instagram are hand-inlined there).

## Facts still requiring confirmation

These are flagged with `verificationRecommended` in the data and are displayed with cautious wording rather than as confirmed fact:

- **UNET — "~20% growth in student participation"**: shown only inside the role's detailed description, not as a homepage stat.
- **Survival English — "500+ professionals trained"**: shown as a headline stat (it is CV-reported) with a visible verification note; update the value directly in `src/data/metrics.ts` once records are confirmed.

## Accessibility

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/sections/accessibility-still.svg" /><img src="./assets/readme/sections/accessibility.svg" width="100%" alt="A browser and phone with a visible focus outline, text contrast, and a reduced-motion toggle." /></picture>

- Skip-to-content link, visible on keyboard focus.
- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`) and a logical heading hierarchy (single `h1` in the hero, `h2` per section).
- All interactive controls are real `<button>`/`<a>` elements, fully keyboard-operable, with visible focus rings.
- `aria-current`, `aria-expanded`, `aria-controls` used where state needs to be conveyed to assistive tech.
- The active-status indicator pairs a pulsing dot with visible text (`Currently Active` / `Actualmente Activo`) — color and animation are never the only signal.
- Respects `prefers-reduced-motion` (Framer Motion via `MotionConfig reducedMotion="user"`, plus a CSS-level fallback for the status pulse).

## What I learned

- A translated page needs its own address. The canonical link, the social URL and the language alternates change together with the text.
- Each claim carries its source, so an unconfirmed number can stay in the data without becoming a headline.
- Windows shows flag emoji as two letters, so the flags are small SVG files.

## Deployment (GitHub Pages)

The production site is deployed at:

```text
https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/
```

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys automatically on every push to `main` (installs with `npm ci`, runs lint, type-check, metadata/asset tests and the production build, then uploads `dist/` as a Pages artifact and deploys it), using the official `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` actions with minimal permissions. [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs the same lint, type-check, test and build steps on every pull request, so a change is checked before it reaches `main`. The 1.4.0 deployment ran on 2026-12-13.

### GitHub Pages base path

`vite.config.ts` deliberately uses `base: "/ChristopherRodriguezCVOnline/"`. Public HTML asset links use Vite's `%BASE_URL%` token, while canonical and social metadata use the complete production URL. Keep all three values synchronized if the repository or host ever changes.

### One-time setup

```bash
# 1. Create the repository on GitHub first (web UI, or `gh repo create` if you have the CLI).

# 2. From this project folder:
git init
git add .
git commit -m "Initial commit: Christopher Rodríguez portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow runs automatically on the push (or re-run it manually from the **Actions** tab) and the site goes live at the URL shown there.

You can also do steps 2 onward from **GitHub Desktop**: "Add local repository" → point it at this folder → "Publish repository".

### Other static hosts

This release is configured specifically for the GitHub Pages project path `base: "/ChristopherRodriguezCVOnline/"`. Do not upload its existing `dist/` unchanged to the root of a Netlify, Vercel or other custom-domain deployment: first change `vite.config.ts` to `base: "/"`, rebuild with `npm run build`, and verify the generated asset URLs. Keep the current project-path base when the alternative host serves the site from `/ChristopherRodriguezCVOnline/` instead of the domain root.

If another host becomes canonical, update the production URL contract in `index.html`, the manifest, robots, sitemap, README and `scripts/verify-public-metadata.mjs` together.

## License

This repository contains Christopher Rodríguez's personal portfolio content and is not licensed for reuse of its personal/professional content (name, CV, biography, photos). The code structure itself may be used as a learning reference.

---

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/LiriothTeltanion/LiriothTeltanion/bf431e9359c02235126bd863726f793f1b528e57/assets/brand/kc-lt-signature-v3b-on-dark.svg">
    <img src="https://raw.githubusercontent.com/LiriothTeltanion/LiriothTeltanion/bf431e9359c02235126bd863726f793f1b528e57/assets/brand/kc-lt-signature-v3b-on-light.svg" width="160" alt="Kevin Cusnir / Lirioth Teltanion signature">
  </picture>
</div>
