# Dimitri Geier — Official Portfolio

A cinematic, ultra-refined portfolio for **Dimitri Geier**, Fort Lauderdale-based AI artist creating generative music, lyrics, and music videos inspired by *The Urantia Book* and released on Urantian Beats.

**Live Site:** https://dimageier.github.io/elias-voss  
**Apple Music:** https://music.apple.com/us/artist/dimitri-geier/1879197040

## Features

- Deep cinematic dark luxury theme with gold #C9A962 accents
- Fully functional global music player (mini + immersive full-screen with waveform visualizer)
- 5 real 2026 albums with authentic track titles from Dimitri Geier’s discography
- Searchable Lyrics & Meditations library with original AI-generated poetic texts
- Private Studio (`Cmd/Ctrl + K`) — password `geier2026` — full CRUD for albums, tracks, and lyrics with localStorage persistence
- Smooth Framer Motion animations, micro-interactions, keyboard shortcuts (Space / Arrow keys)
- Prominent Apple Music deep links in Navbar and every album modal
- Fully responsive, static-export ready for GitHub Pages

## Tech Stack

- Next.js 16 (App Router + `output: 'export'`)
- TypeScript + Tailwind CSS
- Framer Motion
- Radix Dialog + Sonner
- Lucide React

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

Outputs to `out/`.

## Deployment

Automatic via GitHub Actions on push to `main` (see `.github/workflows/deploy.yml`).

The workflow sets `GITHUB_PAGES=true`, builds the static site, and deploys via the official GitHub Pages action.

## Studio Access

Press **Cmd/Ctrl + K** (or click **ENTER THE STUDIO**).

Access code:

> **geier2026**

All changes (new albums, tracks, lyrics) are saved to localStorage and survive refresh.

## About the Artist

Dimitri Geier generates music and visuals using advanced AI models. His work is deeply informed by the cosmology of *The Urantia Book* — the Paradise Trinity, the Eternal Son, the Infinite Spirit, and the nature of Deity. Releases appear on the Urantian Beats label (DistroKid).

---

*AI-generated sonic architectures. Music, lyrics, and visuals born from the infinite.*
