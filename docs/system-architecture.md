# System Architecture

## High-Level Overview

Glow Cosmetics is a client-side single-page application (SPA) with no backend dependency for core product browsing. AI features (image generation, store locator) use Google Gemini API called directly from the browser.

```
┌─────────────────────────────────────────────────────────────┐
│                     User Browser                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React 19 SPA                            │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  Router (react-router-dom v7)                  │ │  │
│  │  │  - Home                                        │ │  │
│  │  │  - ProductDetail                               │ │  │
│  │  │  - Orders                                      │ │  │
│  │  │  - AIStudio (lazy-loaded)                      │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                      │  │
│  │  App State (props-based):                          │  │
│  │  - language ('en' | 'vi')                          │  │
│  │  - cart: Product[]                                 │  │
│  │  - activeCategory: string                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │        External APIs (Called from Browser)           │  │
│  │  - Google Gemini API (AIStudio, StoreLocator)       │  │
│  │  - Google Maps (via Gemini integration)             │  │
│  │  - Browser Geolocation API                          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Architecture Layers

### 1. Presentation Layer (Components)

**Pages** (`src/pages/`)
- `Home.tsx` — Main landing page with hero, categories, product grid, testimonials, store locator, newsletter
- `ProductDetail.tsx` — Single product view with related product suggestions
- `Orders.tsx` — Mock order history page
- `AIStudio.tsx` — AI image generation interface (lazy-loaded)

**Components** (`src/components/`)
- `Navbar.tsx` — Header with language toggle, cart icon
- `Footer.tsx` — Footer with links and branding
- `StoreLocator.tsx` — Store finder section with geolocation

**Characteristics:**
- Receive props from `App.tsx`
- Stateless (state lives in `App.tsx` or component-local)
- Use Framer Motion for animations
- Tailwind CSS for styling

### 2. State Management Layer

**Location:** `App.tsx`

**State Variables:**
```typescript
const [lang, setLang] = useState<Language>('en');
const [cart, setCart] = useState<Product[]>([]);
const [activeCategory, setActiveCategory] = useState('all');
```

**Pattern:** Props-based state threading
- State flows down as props
- Callbacks flow up to App.tsx
- No Context API or Redux (intentionally simple)

**Example:**
```typescript
<Home 
  t={translations[lang]}
  activeCategory={activeCategory}
  setActiveCategory={setActiveCategory}
  onAddToCart={handleAddToCart}
/>
```

### 3. Data Layer

**Product Catalog:**
- Defined in `src/translations.ts` as `products` array
- NOT fetched from API (static data)
- Structure: `{ id, name, price, image, category, description }`

**Translations:**
- Defined in `src/translations.ts`
- Type-safe keys via `Translation` interface in `src/types.ts`
- Two languages: English (`en`), Vietnamese (`vi`)

**Runtime Data (Mock):**
- Order history in `Orders.tsx` (hardcoded mock orders)
- Geolocation data in `StoreLocator.tsx` (browser API)

### 4. External Services

#### Google Gemini API

**Usage:**
1. **AIStudio.tsx** — Image generation
   - Model: `gemini-3.1-flash-image-preview`
   - Input: Text prompt
   - Output: Base64-encoded PNG image

2. **StoreLocator.tsx** — Store lookup with maps
   - Model: `gemini-3-flash-preview`
   - Tools: Google Maps
   - Input: Location query + geolocation
   - Output: Store names, addresses, ratings

**Authentication:**
- API key injected at build time via `GEMINI_API_KEY` env var
- Defined in `.env.local` (not version-controlled)
- Injected into browser via `vite.config.ts` `define` block

**Error Handling:**
- AIStudio: Shows error message, fallback UI
- StoreLocator: Displays mock stores on API failure

### 5. Styling System

**Framework:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin)

**Theme Variables** (`src/index.css`):
```css
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-primary: #C2185B;
  --color-accent: #D4A574;
  --color-wine: #4A0E2A;
  --color-cream: #FFF8F0;
}
```

**Custom Utilities:**
- `.glass` — Frosted glass effect with blur
- `.text-gradient` — Rose gradient text

**Color Usage:**
- `rose-700` → Primary (#C2185B)
- `bg-[#FFF8F0]` → Cream background
- `amber-400` / `yellow-400` → Secondary accents

---

## Request/Response Flow

### Product Browsing Flow

```
User clicks category
    ↓
Home.tsx: handleCategoryChange()
    ↓
setActiveCategory() → updates App.tsx state
    ↓
Home.tsx re-renders with filtered products
    ↓
ComponentCache: products filtered from translations.ts
    ↓
ProductCard components render
```

### AI Image Generation Flow

```
User navigates to /ai-studio
    ↓
React.lazy() loads AIStudio.tsx (code-split)
    ↓
Suspense fallback shows spinner
    ↓
AIStudio mounted
    ↓
User enters prompt, clicks generate
    ↓
GoogleGenAI SDK initialized with GEMINI_API_KEY
    ↓
API call: generateContent({
  model: 'gemini-3.1-flash-image-preview',
  prompt: user input,
  config: { imageSize: '1K', aspectRatio: '1:1' }
})
    ↓
Response: base64-encoded PNG image
    ↓
setGeneratedImage() → display to user
    ↓
User can download via download attribute
```

### Store Locator Flow

```
Home page mounts
    ↓
StoreLocator component rendered off-screen
    ↓
IntersectionObserver watches section
    ↓
User scrolls near StoreLocator
    ↓
IntersectionObserver fires (rootMargin: 200px)
    ↓
Browser geolocation.getCurrentPosition()
    ↓
GoogleGenAI.generateContent({
  model: 'gemini-3-flash-preview',
  tools: [{ googleMaps: {} }],
  query: top 3 cosmetics stores near me
})
    ↓
Response: Store[] with name, address, rating, phone
    ↓
setStores() → render store cards
    ↓
observer.disconnect() (data only fetched once)
```

---

## Performance Architecture

### Code Splitting

**Lazy-Loaded Routes:**
- AIStudio: Deferred until `/ai-studio` accessed
- Reduces initial bundle by ~30-40KB (Gemini SDK overhead)

**Bundled Inline:**
- Home, ProductDetail, Orders, Navbar, Footer
- Needed immediately, small (<5KB each)

### Optimization Techniques

1. **IntersectionObserver (StoreLocator)**
   - Defers API call until user scrolls near section
   - Saves API quota and network bandwidth
   - Implemented with `useRef` to prevent duplicate fetches

2. **Google Fonts Preloading**
   - Inter font loaded in `index.html` with `preload`
   - Improves Largest Contentful Paint (LCP)

3. **Tailwind CSS v4 Zero Runtime**
   - No runtime CSS engine
   - All styles computed at build time
   - Vite plugin handles tree-shaking

4. **Component Memoization**
   - Only used where proven necessary
   - Most components re-render efficiently due to small scope

### Loading States

**AIStudio:**
```
Initial: Loading spinner
↓ (when lazy component loaded)
Ready: Input form visible
↓ (when generating)
Generating: Spinner + "Creating magic..." message
↓ (on complete)
Display: Generated image with download button
```

**StoreLocator:**
```
Initial: Skeleton loaders (3x cards)
↓ (when IntersectionObserver fires & API responds)
Loaded: Store cards with details
↓ (on error)
Fallback: Mock flagship stores + error message
```

---

## Routing Architecture

**Router:** BrowserRouter (react-router-dom v7)

**Routes:**

| Route | Component | State Needed | Lazy? | Data Source |
|-------|-----------|-------------|-------|------------|
| `/` | Home | lang, cart, activeCategory | No | translations.ts |
| `/product/:id` | ProductDetail | lang, cart | No | translations.ts |
| `/orders` | Orders | lang | No | Mock data (hardcoded) |
| `/ai-studio` | AIStudio | lang | **Yes** | Google Gemini API |

**SPA Fallback:**
- `vercel.json` configured to rewrite all non-matching routes to `/`
- Enables browser history, bookmarks, sharing

---

## State Flow Diagram

```
App.tsx (Source of Truth)
├── lang: 'en' | 'vi'
│   ├── → Navbar (language toggle)
│   ├── → Home, ProductDetail, Orders, AIStudio (translations)
│   └── → StoreLocator (translations)
├── cart: Product[]
│   ├── → Navbar (cart count)
│   └── → Home (onAddToCart callback)
└── activeCategory: string
    └── → Home (category filter)
```

**State Updates:**
- User changes language → `setLang()` → all components re-render with new `t` object
- User adds product → `handleAddToCart()` → cart count updates
- User filters category → `setActiveCategory()` → Home re-renders filtered grid

---

## Component Composition

### Page Composition (Home.tsx)

```
Home
├── Hero section
├── Benefits grid
├── Category filter
├── Product grid
│   └── ProductCard (repeated)
├── Testimonials
├── StoreLocator
│   └── (IntersectionObserver, lazy API call)
└── Newsletter signup
```

### Component Dependencies

```
App
├── Navbar (receives lang, setLang, t, cartCount)
├── Routes
│   ├── Home (receives t, activeCategory, setActiveCategory, onAddToCart)
│   │   └── ProductCard (receives product, t, onAddToCart)
│   ├── ProductDetail (receives t, onAddToCart)
│   │   └── ProductCard (related products)
│   ├── Orders (receives t)
│   └── AIStudio (receives t) [lazy-loaded]
│       └── (GoogleGenAI initialization)
└── Footer (receives t)
```

---

## Type System

**Core Types** (`src/types.ts`):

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
  // All UI strings, 50+ keys
  hero: string;
  products: string;
  // ... etc
}
```

**Component Props:** All typed with interfaces, no `any` types

---

## Build Pipeline

```
Source Code (TypeScript, JSX, CSS)
    ↓
Vite (build tool)
├── TypeScript → ES2020 JavaScript
├── JSX → React.createElement() calls
├── Tailwind CSS v4 → Optimized CSS (tree-shaken)
├── Code-split routes → Separate bundles
└── GEMINI_API_KEY injected via define block
    ↓
dist/
├── index.html
├── assets/
│   ├── index-*.js (main bundle, AIStudio lazy)
│   └── styles-*.css (Tailwind output)
    ↓
Deploy to Vercel
├── vercel.json: SPA rewrites configured
├── index.html served on all routes
└── Client-side router handles navigation
```

---

## Security Considerations

1. **API Key Exposure**
   - `GEMINI_API_KEY` visible in browser (client-side only)
   - Gemini API has browser-origin restrictions
   - No sensitive user data stored in browser

2. **Geolocation Permission**
   - Browser prompts user for geolocation consent
   - Only used in StoreLocator (optional)
   - Gracefully falls back if denied

3. **CORS**
   - Gemini API supports CORS (no server proxy needed)
   - No authentication tokens required per-request

---

## Scalability Notes

### Current Limitations
- No backend → no user accounts, order persistence, checkout
- Static product catalog → updates require recompile
- No database → all data hardcoded or API-generated

### Future Scaling Options
1. **Add Backend (Node.js/Python)**
   - User authentication, order persistence
   - Product database, inventory management
   - Payment processing (Stripe)

2. **Headless CMS**
   - Manage products without code changes
   - Separate content from presentation

3. **Real-time Features**
   - WebSockets for live inventory
   - Real-time notifications

4. **Analytics**
   - Segment, Mixpanel, or GA4 integration
   - Track user behavior, funnel analysis

---

## Debugging & Monitoring

### Development Mode
```bash
npm run dev  # Starts Vite dev server on :3000
# Hot Module Replacement (HMR) enabled
# React DevTools browser extension recommended
```

### Build Validation
```bash
npm run build       # Check for errors
npm run preview     # Simulate production locally
npm run lint        # TypeScript type check
```

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Blank page after deploy | vercel.json misconfigured | Check SPA rewrite rules |
| API key undefined | .env.local missing | Set `GEMINI_API_KEY` in .env.local |
| Images not loading | Geolocation denied | Check browser permissions |
| Styles not applied | Tailwind class not recognized | Verify class in index.css or config |
| Type errors on build | Missing types on props | Run `npm run lint`, check types.ts |
