# GlowBound

**GlowBound** is a neon arcade survival browser game built with **Next.js, TypeScript, and HTML5 Canvas**. Steer a glowing orb through hazards, collect energy gems, chain combos, and chase a higher score in **Classic** and **Daily** challenge modes.

[![CI](https://github.com/Sohail-AI-Architect/GlowBound/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/GlowBound/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-glow--bound.vercel.app-000000?logo=vercel&logoColor=white)](https://glow-bound.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**Play now:** https://glow-bound.vercel.app

## Screenshots

| Home Menu | Gameplay | Game Over |
|---|---|---|
| ![GlowBound home menu](docs/screenshots/home-menu.png) | ![GlowBound gameplay](docs/screenshots/gameplay.png) | ![GlowBound game over screen](docs/screenshots/game-over.png) |

## Gameplay / Features

- **Classic mode:** endless survival with personal best tracking.
- **Daily challenge:** UTC-seeded daily run (same challenge for the day).
- **Responsive controls:** mouse pointer steering, touch drag, keyboard (Arrow keys / WASD).
- **Core mechanics:** survival scoring, energy gems, combo window, multiplier growth (up to 8x), levels, hearts/HP.
- **Polished game systems:** pause/resume, mute toggle, reduced-motion support, tab-visibility pause, local progress storage, shareable score flow.
- **Production-ready web app:** SEO pages (How to Play, About, Contact, Privacy, Terms), OG image, sitemap/robots, structured data.

## Controls & Scoring

| Input | Action |
|---|---|
| Mouse / Touch / Arrow keys / WASD | Steer the orb |
| Space / Enter | Start / confirm |
| P / Escape | Pause / resume |
| M | Mute / unmute |

**Scoring (high level):**
- Survive to earn time-based points (multiplier applied).
- Collect gems for bonus points and combo progress.
- Every 4 gems increases multiplier (up to 8x).
- Taking a hit resets multiplier; keep the combo window alive.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI:** React 19 + Tailwind CSS
- **Game engine:** HTML5 Canvas (custom engine/renderer)
- **Testing:** Node test runner (`node --test`)
- **Deployment:** Vercel

## Local Setup

```bash
git clone https://github.com/Sohail-AI-Architect/GlowBound.git
cd GlowBound
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` if you want to set a canonical production URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If unset, local fallback is used and canonical/indexing behavior is handled safely by the app configuration.

## Verified Checks

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

CI (GitHub Actions, Node 22) runs the same checks on push/PR.

## License

MIT — see [LICENSE](LICENSE).
