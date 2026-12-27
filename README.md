# GlowBound — Neon Arcade Survival Game

[![CI](https://github.com/Sohail-AI-Architect/GlowBound/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/GlowBound/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://glow-bound.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

**GlowBound** is a free neon arcade survival game built with Next.js, TypeScript, and HTML5 Canvas. Steer a glowing orb, dodge hazards, collect energy gems, and chain combos for a higher score — no download, no sign-up.

**Live demo:** https://glow-bound.vercel.app

## Try the demo

Start a round, steer around hazards and compare the controls on desktop and mobile. The architecture section separates game state and drawing from the surrounding interface.

[Open the demo](https://glow-bound.vercel.app) · [Inspect CI runs](https://github.com/Sohail-AI-Architect/GlowBound/actions)

## What It Solves

**Problem:** Most small browser-game demos feel unfinished (weak UX, no polish, no mobile/supporting pages, no quality checks).

**Solution:** GlowBound delivers a complete playable product experience: responsive gameplay UI, polished pages, theme support, SEO metadata, tests, and CI — packaged as a portfolio-ready client/demo project.

## Screenshots

| Home (Dark) | Gameplay (Dark) | Gameplay (Light) |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Gameplay](docs/screenshots/gameplay.png) | ![Gameplay light](docs/screenshots/gameplay-light.png) |

## Key Features

- **Playable canvas arcade loop:** movement, hazards, gems, combos, pause/resume/game-over states.
- **Classic + Daily mode:** daily seeded challenge with local best tracking.
- **Dark/Light theme toggle:** system preference + `localStorage` persistence.
- **Responsive UI polish:** mobile-friendly nav/layout, clear controls/overlays, smooth micro-interactions.
- **Accessibility-minded UX:** keyboard controls, focus styles, reduced-motion support.
- **SEO-ready:** metadata, OpenGraph/Twitter image, sitemap/robots, structured data.
- **Quality checks:** ESLint, TypeScript, unit tests, CI workflow.

## Architecture

```mermaid
flowchart LR
  U[Player Browser] --> UI[Next.js App Router UI]
  UI --> GAME[GlowBoundGame Client Component]
  GAME --> ENGINE[Game Engine (Canvas/State)]
  GAME --> AUDIO[Sound Engine]
  GAME --> STORE[Local Progress Storage]
  UI --> SEO[Metadata / OG / Sitemap / Robots]
  ENGINE --> RENDER[HTML5 Canvas Render Loop]
```

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS
- **Game:** HTML5 Canvas + custom engine logic
- **Testing:** Node test runner (`node --test`)
- **CI:** GitHub Actions

<details>
<summary>Blank configuration checklist</summary>

Copy only the settings you need into local environment files. Keep credentials outside Git.

| Template | Variable | Local value |
| --- | --- | --- |
| [.env.example](.env.example) | `NEXT_PUBLIC_SITE_URL` | |

</details>

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

See `.env.example` (optional/public site config):

- `NEXT_PUBLIC_SITE_URL` (optional) — canonical production URL for metadata/sitemap

> No secrets are required for local gameplay.

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Security / Privacy Notes

- No account/auth required.
- Scores/progress are stored locally in the browser (no backend database).
- No secret keys committed; env template provided.

## License

MIT — see [LICENSE](./LICENSE).
