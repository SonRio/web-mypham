# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Glow Cosmetics** — a cosmetics e-commerce SPA built with React 19, TypeScript, Vite, and Tailwind CSS v4. Supports English/Vietnamese i18n. Features an AI Beauty Studio page powered by the Gemini API for image generation. Originally scaffolded from Google AI Studio.

Deployed on Vercel with SPA fallback rewrites (`vercel.json`).

## Commands

- `npm run dev` — start dev server on port 3000
- `npm run build` — production build (output: `dist/`)
- `npm run lint` — type-check only (`tsc --noEmit`), no ESLint configured
- `npm run preview` — preview production build
- `npm run clean` — remove `dist/`

## Architecture

### Routing & State

Client-side routing via `react-router-dom` v7 (BrowserRouter). All app state (language, cart, active category) lives in `App.tsx` and is passed down as props — no state management library.

Routes:
- `/` — Home (hero, benefits, categories, products grid, testimonials, store locator, newsletter)
- `/product/:id` — Product detail with related products
- `/orders` — Order history (currently mock data)
- `/ai-studio` — AI image generation via Gemini API

### i18n

Static key-value translation system in `src/translations.ts`. `Language` type is `'en' | 'vi'`. The `Translation` interface in `src/types.ts` defines all keys. A `t` object is threaded through components as a prop.

Product data is also co-located in `src/translations.ts` (exported as `products` array) — not fetched from an API.

### Styling

Tailwind CSS v4 via `@tailwindcss/vite` plugin (not PostCSS). Custom theme in `src/index.css` using `@theme` directive:
- `--font-sans: "Inter"` (loaded from Google Fonts in `index.html`)
- `--color-primary: #C2185B` (deep rose)
- `--color-accent: #D4A574` (gold)
- `--color-wine: #4A0E2A` (dark wine)
- `--color-cream: #FFF8F0` (cream background)
- Utility classes: `.glass` (frosted glass effect), `.text-gradient` (rose gradient: `from-rose-700 to-rose-500`)

### Animations

Uses `motion` package (Framer Motion) imported as `motion/react`. Animations are inline per-component (no shared animation config).

### AI Integration

`src/pages/AIStudio.tsx` uses `@google/genai` SDK directly in the browser. The page is lazy-loaded via `React.lazy()` in `App.tsx` with a loading fallback. The `GEMINI_API_KEY` env var is injected at build time via `vite.config.ts` `define` block. Set it in `.env.local`.

**StoreLocator Optimization:** Uses `IntersectionObserver` for lazy fetching—data only loads when the section scrolls into view, reducing initial page load overhead.

### Path Alias

`@` maps to project root (not `src/`). Configured in both `vite.config.ts` (resolve.alias) and `tsconfig.json` (paths).

### Key Types

- `Product` — `{ id, name, price, image, category, description }`
- `Language` — `'en' | 'vi'`
- `Translation` — all i18n string keys

### Icons

`lucide-react` for all icons. No icon sprite or custom SVGs.
