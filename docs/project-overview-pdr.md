# Glow Cosmetics — Project Overview & PDR

## Project Summary

**Glow Cosmetics** is a premium cosmetics e-commerce single-page application (SPA) built with React 19, TypeScript, Vite, and Tailwind CSS v4. The platform features a curated product catalog, AI-powered beauty studio for image generation (via Google Gemini API), and multi-language support (English/Vietnamese).

**Status:** Production-ready, deployed on Vercel
**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, react-router-dom v7
**Key Features:** Product browsing, AI image generation, store locator, order history, i18n support

---

## Product Development Requirements (PDR)

### Functional Requirements

1. **Product Catalog**
   - Display curated cosmetics products with images, prices, descriptions
   - Filter products by category (skincare, makeup, fragrance)
   - Product detail pages with related product suggestions
   - Cart functionality (add products to cart, persist count in UI)

2. **AI Beauty Studio**
   - Allow users to input text prompts describing desired cosmetic looks
   - Generate high-quality images using Google Gemini API
   - Display generated images with download capability
   - Lazy-load AIStudio route for performance

3. **Store Locator**
   - Identify nearby cosmetics stores using geolocation
   - Query Google Maps data via Gemini API integration
   - Lazy-load store data when section scrolls into view (IntersectionObserver)
   - Display store ratings, addresses, and phone numbers

4. **Multi-Language Support**
   - English and Vietnamese language options
   - Static translation keys in `src/translations.ts`
   - Language context passed through component props

5. **Navigation & Routing**
   - Home page with hero, product grid, testimonials, newsletter
   - Product detail pages (`/product/:id`)
   - Orders page with mock order history
   - AI Studio page (`/ai-studio`)

### Non-Functional Requirements

1. **Performance**
   - Lazy-load AIStudio route to reduce initial bundle size
   - StoreLocator uses IntersectionObserver to defer API calls until needed
   - Optimized Tailwind CSS v4 build with zero runtime overhead

2. **User Experience**
   - Smooth page transitions and animations (Framer Motion)
   - Responsive design (mobile-first, tested on tablet/desktop)
   - Glass-morphism UI effects and gradient text accents
   - Loading states and error handling for API calls

3. **Deployment**
   - SPA fallback rewrites configured in `vercel.json`
   - Google Fonts (Inter) preloaded in `index.html` for optimal LCP
   - SEO meta tags (OG, Twitter) for social sharing
   - Environment variable injection at build time (`GEMINI_API_KEY`)

4. **Maintainability**
   - No external state management library (props-based state threading)
   - Clear component composition and separation of concerns
   - Type safety with TypeScript
   - Self-documenting code with comments on complex logic

---

## Design & Styling

### Color Palette

| Color | Hex | Purpose |
|-------|-----|---------|
| Primary Rose | #C2185B | Buttons, highlights, primary interactive elements |
| Accent Gold | #D4A574 | Secondary highlights, decorative accents |
| Dark Wine | #4A0E2A | Text contrast, emphasis |
| Cream | #FFF8F0 | Page backgrounds, light surfaces |

### Typography

- **Font:** Inter (loaded from Google Fonts)
- **Weights Used:** 400, 500, 600, 700, 900
- **Line Height:** Tailwind defaults (system-optimized)

### Key CSS Classes

- `.glass` — Frosted glass effect: `bg-white/70 backdrop-blur-md border border-white/20`
- `.text-gradient` — Rose gradient text: `from-rose-700 to-rose-500`

---

## Architecture Decisions

### State Management
- **Decision:** Props-based state threading from `App.tsx`
- **Rationale:** Small app scope, simple state requirements (language, cart, active category)
- **Trade-off:** Prop drilling, but avoids Redux/Context overhead for this project

### Routing
- **Library:** react-router-dom v7
- **Pattern:** BrowserRouter with SPA fallback rewrites
- **Route Lazy-Loading:** AIStudio uses `React.lazy()` with Suspense boundary

### i18n Strategy
- **Approach:** Static key-value object in `src/translations.ts`
- **Rationale:** Simple, no runtime overhead, all strings are known at build time
- **Limitation:** Requires recompile for translation updates

### Performance Optimizations
1. **AIStudio Lazy-Loading:** Defers Gemini API import until route is accessed
2. **StoreLocator IntersectionObserver:** Only fetches store data when section scrolls into view
3. **Google Fonts Preloading:** Inter font loaded in `index.html` to optimize LCP

### API Integration
- **Gemini API:** Called directly from browser (client-side)
- **Authentication:** API key injected at build time via `GEMINI_API_KEY` environment variable
- **Safety:** Key is defined in `.env.local` (not in version control)

---

## File Structure Overview

```
src/
├── pages/
│   ├── Home.tsx              # Hero, categories, products, testimonials, locator
│   ├── ProductDetail.tsx     # Product detail with related items
│   ├── Orders.tsx            # Mock order history
│   └── AIStudio.tsx          # AI image generation (lazy-loaded)
├── components/
│   ├── Navbar.tsx            # Header with language toggle
│   ├── Footer.tsx            # Footer section
│   ├── StoreLocator.tsx      # Store finder with geolocation
│   └── (other UI components)
├── types.ts                  # TypeScript interfaces (Product, Language, Translation)
├── translations.ts           # i18n strings and product catalog
├── index.css                 # Tailwind config with @theme, .glass, .text-gradient
├── App.tsx                   # Router setup, app state
└── main.tsx                  # React entry point

public/
└── (static assets)

index.html                     # SEO meta tags, font preload
vite.config.ts               # Vite build config, GEMINI_API_KEY injection
tsconfig.json                # TypeScript config, @ path alias
vercel.json                  # SPA fallback rewrites
```

---

## Success Criteria

1. **Functionality**
   - All routes accessible and rendered correctly
   - Product catalog displays without errors
   - AI Studio generates images on valid prompts
   - Store locator loads stores when scrolled into view

2. **Performance**
   - Initial page load (LCP) under 2.5 seconds
   - Time to Interactive (TTI) under 4 seconds
   - AI Studio bundle deferred until route accessed

3. **User Experience**
   - Smooth animations and transitions
   - Clear loading states and error messages
   - Mobile-responsive across all breakpoints

4. **Code Quality**
   - TypeScript strict mode enabled
   - No console errors or warnings
   - Clean component structure with comments

---

## Known Limitations & Future Work

1. **Cart Functionality**
   - Currently UI-only (count displayed, no persistence)
   - No checkout flow implemented

2. **Order History**
   - Using mock data; real orders require backend API

3. **Store Locator**
   - Relies on browser geolocation (may be denied)
   - Falls back to flagship stores if API fails

4. **i18n**
   - Adding languages requires code changes + rebuild
   - No runtime translation swapping

---

## Deployment Notes

- **Hosting:** Vercel
- **Build Command:** `npm run build`
- **Preview Command:** `npm run preview`
- **Environment Variables:** `GEMINI_API_KEY` (required for AI features)
- **Rewrites:** `vercel.json` configured for SPA fallback
