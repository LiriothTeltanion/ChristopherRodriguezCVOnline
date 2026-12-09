# Changelog

All notable changes to the public portfolio are recorded here.

## Unreleased

### Added

- English/Spanish content parity tests (`tests/content-parity.test.mjs`): matching UI translation keys, no empty localized fields, unique record ids and the unverified-metric rule. They run with Node's built-in test runner as part of `npm test`, with no new dependencies.

## 1.1.0 — 2026-07-18

### Added

- Real desktop, mobile and current-teaching product captures generated from the application.
- A 1280 × 640 social-preview PNG composed from the real interface.
- A compact three-scene SVG product tour with a static reduced-motion fallback.
- Reproducible visual-capture tooling and public-metadata integrity tests.
- A sitemap and GitHub Pages-aware web-app manifest.

### Changed

- Replaced every placeholder-domain canonical, Open Graph, Twitter and JSON-LD URL with the verified GitHub Pages URL.
- Added complete social-image dimensions, type and alternative text.
- Added explicit lint, type-check, metadata-test and build gates to deployment CI.

## 1.0.0

- Initial bilingual React and TypeScript portfolio release.
