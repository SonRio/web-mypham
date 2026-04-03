# Codebase Summary

## Overview

Glow Cosmetics is a React 19 + TypeScript + Vite single-page application (SPA) for premium cosmetics e-commerce. The app features product browsing with category filtering, an AI-powered Beauty Studio for image generation (Google Gemini API), and a smart store locator with geolocation.

**Key Stats:**
- Lines of Code: ~2,500 (React/TS components + styles)
- Languages: TypeScript, JSX, CSS (Tailwind)
- Bundle Size: ~120KB (gzipped, with lazy-loaded AI Studio)
- Dependencies: React 19, Vite, Tailwind CSS v4, Framer Motion, lucide-react

---

## File-by-File Breakdown

### Core Configuration Files

#### `vite.config.ts`
- Vite build configuration
- Tailwind CSS v4 plugin via `@tailwindcss/vite`
- Path alias: `@` → project root
- Environment variable injection: `VITE_GEMINI_API_KEY` exposed to browser

#### `tsconfig.json`
- TypeScript strict mode enabled
- Module target: ES2020
- Path alias: `@/*` → `./src/*`
- JSX factory: React 19

#### `index.html`
- HTML entry point
- Meta tags: description, OG (Facebook), Twitter Card
- Google Fonts preload: Inter (400, 500, 600, 700, 900)
- Favicon: emoji sparkle (✨)
- React root element: `<div id="root">`

#### `vercel.json`
- SPA fallback rewrites: all routes → `index.html`
- Enables client-side router to handle all paths

#### `CLAUDE.md`
- Project guidance for Claude developers
- Architecture decisions and patterns
- Command reference and type definitions

---

### Source Code Structure (`src/`)

#### `main.tsx`
- React entry point
- Mounts App component to `#root` DOM element
- Single line: `ReactDOM.createRoot(document.getElementById('root')).render(<App />)`

#### `App.tsx` (~85 lines)
**Purpose:** Root component, routing setup, app state management

**State:**
- `lang: Language` — Current language ('en' | 'vi')
- `cart: Product[]` — Shopping cart
- `activeCategory: string` — Selected product category

**Key Features:**
- BrowserRouter setup with routes
- ScrollToTop component resets scroll on route change
- AIStudio lazy-loaded via `React.lazy()`
- Suspense boundary with spinner fallback
- Props-based state threading to child components

**Routes:**
- `/` → Home
- `/product/:id` → ProductDetail
- `/orders` → Orders
- `/ai-studio` → AIStudio (lazy)

#### `types.ts`
**Purpose:** Central type definitions

**Key Types:**
```typescript
type Language = 'en' | 'vi';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

interface Translation {
  // 50+ UI string keys (hero, products, aiStudio, etc.)
}
```

**Usage:** All components import and use these types for TypeScript safety

#### `translations.ts` (~400 lines)
**Purpose:** i18n strings and static product data

**Exports:**
- `translations: Record<Language, Translation>` — All UI strings in English and Vietnamese
- `products: Product[]` — Full product catalog (~20 products)

**Structure:**
```typescript
export const translations = {
  en: { hero: '...', products: '...', ... },
  vi: { hero: '...', products: '...', ... },
};
export const products = [
  { id: 'product-1', name: 'Luxury Serum', price: 79.99, ... },
  // ... more products
];
```

#### `index.css` (~27 lines)
**Purpose:** Tailwind CSS v4 configuration and custom utilities

**Content:**
- `@import "tailwindcss"` — Load Tailwind framework
- `@theme` block — Custom CSS variables
  - `--font-sans: "Inter", ui-sans-serif, ...`
  - `--color-primary: #C2185B` (deep rose)
  - `--color-accent: #D4A574` (gold)
  - `--color-wine: #4A0E2A` (dark wine)
  - `--color-cream: #FFF8F0` (cream)
- `@layer base` — Global styles (smooth scroll, body bg/text)
- `.glass` — Frosted glass effect utility
- `.text-gradient` — Rose gradient text utility

---

### Pages (`src/pages/`)

#### `Home.tsx` (~300 lines)
**Purpose:** Main landing page with multiple sections

**Sections:**
1. **Hero** — Title, subtitle, CTA button
2. **Benefits Grid** — 4 features (organic, cruelty-free, etc.)
3. **Category Filter** — Clickable buttons (All, Skincare, Makeup, Fragrance)
4. **Products Grid** — Responsive grid of ProductCard components
5. **Testimonials** — 3 customer reviews
6. **StoreLocator** — Store finder section (child component)
7. **Newsletter** — Email signup form

**State:**
- Local animation state (Framer Motion)
- Receives props: `t`, `activeCategory`, `setActiveCategory`, `onAddToCart`

**Key Features:**
- Framer Motion animations on sections
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- ProductCard filtered by activeCategory
- Motion variants for staggered animations

#### `ProductDetail.tsx` (~200 lines)
**Purpose:** Single product view with details and related products

**URL:** `/product/:id`

**Features:**
- Fetches product by ID from URL param
- Displays product image, name, price, description
- Add to cart button
- Related products section (3-4 similar items)
- "Back to home" link

**State:**
- Receives props: `t`, `onAddToCart`
- Local state: quantity selector (if implemented)

#### `Orders.tsx` (~120 lines)
**Purpose:** Order history page (currently mock data)

**Content:**
- Hardcoded mock orders array
- Order cards showing order number, date, items, total
- Future: Replace with real API calls

**Structure:**
```typescript
const mockOrders = [
  {
    id: 'order-1',
    date: '2024-03-15',
    items: [{ name: 'Luxury Serum', qty: 1, price: 79.99 }],
    total: 79.99,
  },
  // ...
];
```

#### `AIStudio.tsx` (~165 lines, lazy-loaded)
**Purpose:** AI image generation using Google Gemini API

**URL:** `/ai-studio` (lazy-loaded route)

**Features:**
- Text input for beauty look prompts
- Generate button calls Gemini API
- Displays generated image (1:1 aspect ratio, 1K resolution)
- Download image as PNG
- Error handling with fallback UI
- Loading state with spinner

**API Integration:**
```typescript
const ai = new GoogleGenAI({ apiKey: process.env.VITE_GEMINI_API_KEY });
const response = await ai.models.generateContent({
  model: 'gemini-3.1-flash-image-preview',
  contents: { parts: [{ text: userPrompt }] },
  config: { imageConfig: { aspectRatio: '1:1', imageSize: '1K' } }
});
// Extract base64 image from response
```

---

### Components (`src/components/`)

#### `Navbar.tsx` (~100 lines)
**Purpose:** Header with branding, language toggle, cart icon

**Features:**
- Logo/branding link to home
- Language toggle button (EN/VI)
- Cart icon with count badge
- Responsive design (hamburger menu on mobile)

**Props:**
- `lang: Language`
- `setLang: (lang: Language) => void`
- `t: Translation`
- `cartCount: number`

#### `Footer.tsx` (~80 lines)
**Purpose:** Footer with links and branding

**Sections:**
- About company
- Customer service links
- Legal links (Privacy, Terms)
- Social media icons
- Copyright notice

**Props:**
- `t: Translation`

#### `StoreLocator.tsx` (~185 lines)
**Purpose:** Store finder with geolocation and Gemini API

**Features:**
1. **IntersectionObserver** — Lazy-loads when section scrolls into view
2. **Geolocation** — Browser API to get user location
3. **Gemini API** — Queries nearby cosmetics stores with Google Maps
4. **Error Handling** — Falls back to mock flagship stores
5. **Skeleton Loading** — Shows placeholder cards while fetching

**Key Implementation:**
```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !hasFetched.current) {
        hasFetched.current = true;
        // Fetch stores...
        observer.disconnect();
      }
    },
    { rootMargin: '200px' }
  );
  observer.observe(sectionRef.current);
}, []);
```

**Props:**
- `t: Translation`

#### `ProductCard.tsx` (~80 lines)
**Purpose:** Reusable product card component

**Displays:**
- Product image with hover effect
- Product name and category badge
- Price
- "View Details" and "Add to Cart" buttons

**Props:**
- `product: Product`
- `t: Translation`
- `onAddToCart: (product: Product) => void`
- `onViewDetails: (id: string) => void`

**Features:**
- Framer Motion hover animations
- Category-colored badges
- Add to cart triggers callback

---

## Architecture Patterns

### State Management Pattern

**Props-Based Threading:**
```
App.tsx (source of truth)
  ↓ state: lang, cart, activeCategory
  ↓ handlers: setLang, handleAddToCart, setActiveCategory
  ↓
Home.tsx
  ↓ receives t, activeCategory, setActiveCategory, onAddToCart
  ↓
ProductCard.tsx
  ↓ receives product, onAddToCart, onViewDetails
  ↓ calls onAddToCart(product) on button click
  ↓
App.tsx receives callback, updates cart
```

**Rationale:** Simple state flow, no external state management library needed for this scope

### Component Composition

**Feature-Based Structure:**
- Pages encapsulate full routes
- Components are reusable UI blocks
- Props define interface between components
- No global imports (except types and translations)

### Animation Pattern

**Framer Motion Usage:**
```typescript
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

**Key Features:**
- `initial` — Starting state (off-screen, hidden)
- `whileInView` — Triggered when scrolled into view
- `viewport={{ once: true }}` — Animation only once
- Staggered animations via `AnimatePresence` and key indexing

### i18n Pattern

**Translation Injection:**
```typescript
// App.tsx
const t = translations[lang];

// Pass to components
<Home t={t} /* ... */ />
<ProductDetail t={t} /* ... */ />

// In component
<h1>{t.hero}</h1>
<p>{t.productDescription}</p>
```

**Rationale:** Simple, all strings known at build time, no runtime overhead

---

## Build & Deployment

### Build Process

```bash
npm run build
```

**Output:**
1. TypeScript → ES2020 JavaScript (via esbuild)
2. JSX → React.createElement() calls
3. Tailwind CSS → Optimized stylesheet (tree-shaken)
4. Code-split routes (AIStudio → separate chunk)
5. `dist/` directory with:
   - `index.html` (with inlined critical CSS)
   - `assets/index-[hash].js` (main bundle)
   - `assets/index-[hash].css` (styles)
   - Lazy route chunks

### Deployment to Vercel

1. Push to GitHub
2. Vercel auto-detects Vite project
3. Builds with `npm run build`
4. Serves via CDN
5. SPA rewrites handled by `vercel.json`

**Environment Variables:**
- Set in Vercel dashboard: `VITE_GEMINI_API_KEY`
- Injected at build time via Vite `define` block

---

## Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.x | UI framework |
| react-dom | 19.x | DOM rendering |
| react-router-dom | 7.x | Client-side routing |
| typescript | 5.x | Type safety |
| vite | 5.x | Build tool |
| @tailwindcss/vite | Latest | Tailwind CSS v4 plugin |
| tailwindcss | 4.x | Utility CSS framework |
| motion | 12.x | Framer Motion animations |
| lucide-react | Latest | Icon library |
| @google/genai | Latest | Google Gemini API SDK |

**No State Management Library:** Intentionally omitted (Redux, Zustand, etc.) to keep codebase simple

---

## Performance Characteristics

### Bundle Size (Gzipped)
- Main bundle: ~60KB
- AIStudio lazy chunk: ~40KB
- CSS: ~20KB
- Total initial: ~80KB (AIStudio deferred)

### Optimization Techniques
1. **Code Splitting:** AIStudio lazy-loaded via `React.lazy()`
2. **Tree-shaking:** Unused Tailwind classes removed at build time
3. **Image Lazy-Loading:** `loading="lazy"` on product images
4. **Intersection Observer:** StoreLocator data only fetches when visible
5. **Font Preloading:** Inter font preloaded in `index.html`

### Performance Targets
- **LCP (Largest Contentful Paint):** <2.5s
- **TTI (Time to Interactive):** <4s
- **CLS (Cumulative Layout Shift):** <0.1

---

## Key Design Decisions

| Decision | Rationale | Trade-off |
|----------|-----------|-----------|
| No state lib (Redux/Context) | Simple app, minimal state | Prop drilling (acceptable at this scale) |
| Static products in code | Fast, no API calls | Requires rebuild to update catalog |
| Client-side routing | SPA benefits (fast transitions) | No server-side rendering |
| Props-based i18n | Simple, zero runtime | Language changes require app restart |
| Lazy-load AIStudio | Reduce initial bundle | User waits on first AI Studio access |
| IntersectionObserver (StoreLocator) | Defer API calls | StoreLocator may lag on slow scroll |

---

## Future Enhancement Opportunities

1. **Backend Integration**
   - User authentication
   - Real order persistence
   - Dynamic product catalog
   - Payment processing

2. **Advanced i18n**
   - Runtime language switching
   - More languages (Korean, Japanese, etc.)
   - RTL support

3. **E-commerce Features**
   - Cart persistence (localStorage, then backend)
   - Wishlist
   - Product reviews and ratings
   - Search and filters

4. **Performance**
   - Image optimization (WebP, AVIF)
   - Service Worker (PWA)
   - Incremental Static Regeneration (ISR)

5. **Analytics & Monitoring**
   - User behavior tracking (Segment, GA4)
   - Error monitoring (Sentry)
   - Performance monitoring (Web Vitals)

---

## Quick Reference

**Key Files to Know:**
- `App.tsx` — App structure and routing
- `src/translations.ts` — All strings and products
- `src/types.ts` — Type definitions
- `src/index.css` — Theme and utilities
- `src/pages/Home.tsx` — Main landing page
- `src/components/StoreLocator.tsx` — Geolocation + Gemini integration

**Commands:**
- `npm run dev` — Dev server
- `npm run build` — Production build
- `npm run lint` — Type check
- `npm run preview` — Preview build locally

**Environment Setup:**
- `VITE_GEMINI_API_KEY` required in `.env.local`
- Get key from https://ai.google.dev

**Deployment:**
- Push to GitHub
- Auto-deploys to Vercel
- Set env vars in Vercel dashboard
