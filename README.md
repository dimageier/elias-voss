# Elias Voss — Official Portfolio

A stunning, ultra-sophisticated cinematic portfolio website for world-class musician and composer **Elias Voss**.

**Live Site:** https://dimageier.github.io/elias-voss

## Features

- Deep cinematic dark theme with elegant gold (#C9A962) accents
- Fully functional global music player with mini + immersive full-screen experience
- 5 original albums with beautiful artwork and 20+ tracks (demo audio)
- Searchable lyrics library with elegant full-view reader
- Private "Studio" (Cmd/Ctrl + K) — password `voss2026` — for live CRUD management with localStorage persistence
- Smooth Framer Motion animations, micro-interactions, and keyboard shortcuts (Space, Arrow keys)
- Fully responsive and production-optimized static site

## Tech Stack

- Next.js 16 (App Router + Static Export)
- TypeScript
- Tailwind CSS
- Framer Motion
- Radix UI Dialog + Sonner toasts
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3002

## Build for GitHub Pages

```bash
npm run build:pages
```

The site is statically exported to the `out/` directory.

## Deployment

This site is automatically deployed to GitHub Pages via GitHub Actions on every push to `main`.

The workflow:
1. Builds the site with `GITHUB_PAGES=true`
2. Uploads the `out/` folder
3. Deploys to GitHub Pages

### Manual deployment (if needed)

```bash
npm run build:pages
npx gh-pages -d out
```

## Studio Access

Press **Cmd/Ctrl + K** (or click "ENTER STUDIO") and use the access code:

> **voss2026**

Inside the Studio you can create, edit, and delete albums, tracks, and lyrics. All changes persist in your browser.

## License

Personal artistic portfolio. All music, lyrics, and design © Elias Voss.

---

*Sound that lingers long after the last note fades.*
