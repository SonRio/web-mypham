# Quick Start Guide

## Setup

### Prerequisites
- Node.js 18+ (verify with `node -v`)
- npm 9+ (verify with `npm -v`)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd web-my-pham

# Install dependencies
npm install

# Create .env.local
echo "VITE_GEMINI_API_KEY=your_key_here" > .env.local
# Get API key: https://ai.google.dev
```

### Environment Variables

**`.env.local`** (not version-controlled):
```
VITE_GEMINI_API_KEY=sk-...your-key-here...
```

**Note:** Prefix with `VITE_` so Vite injects at build time.

---

## Development

### Start Dev Server
```bash
npm run dev
# Opens http://localhost:3000 (HMR enabled)
```

### Type Checking
```bash
npm run lint
# Runs tsc --noEmit (TypeScript validation)
```

### Build for Production
```bash
npm run build
# Output: dist/ (ready for Vercel)
```

### Preview Production Build Locally
```bash
npm run preview
# Runs built app on local server
```

### Clean Build Artifacts
```bash
npm run clean
# Removes dist/ directory
```

---

## Project Structure

```
web-my-pham/
├── docs/                          # This documentation
├── src/
│   ├── pages/
│   │   ├── Home.tsx              # Main landing page
│   │   ├── ProductDetail.tsx     # Single product view
│   │   ├── Orders.tsx            # Order history (mock)
│   │   └── AIStudio.tsx          # AI image generation
│   ├── components/
│   │   ├── Navbar.tsx            # Header
│   │   ├── Footer.tsx            # Footer
│   │   ├── StoreLocator.tsx      # Store finder
│   │   └── (other UI components)
│   ├── types.ts                  # TypeScript interfaces
│   ├── translations.ts           # i18n strings + products
│   ├── index.css                 # Tailwind config + custom CSS
│   ├── App.tsx                   # Router + app state
│   └── main.tsx                  # React entry point
├── public/                        # Static assets
├── index.html                     # HTML template (SEO meta)
├── vite.config.ts               # Build config
├── tsconfig.json                # TypeScript config
├── vercel.json                  # SPA deployment config
├── CLAUDE.md                    # Project guidance
└── package.json
```

---

## Key Commands Summary

| Command | Purpose | Output |
|---------|---------|--------|
| `npm run dev` | Start development server | Localhost :3000 with HMR |
| `npm run build` | Create production bundle | `dist/` directory |
| `npm run preview` | Test production build locally | Localhost with built app |
| `npm run lint` | Type check only | TypeScript errors/warnings |
| `npm run clean` | Remove build artifacts | Deletes `dist/` |

---

## Common Development Tasks

### Add a New Product

1. Edit `src/translations.ts`:
```typescript
export const products: Product[] = [
  // ...existing products
  {
    id: 'new-product-id',
    name: 'New Product Name',
    price: 59.99,
    image: 'https://images.unsplash.com/...',
    category: 'skincare',
    description: 'Product description here',
  },
];
```

2. Products auto-appear in Home and ProductDetail pages

### Add a Translation String

1. Add key to `src/types.ts` `Translation` interface:
```typescript
interface Translation {
  // ...
  newString: string;
}
```

2. Add both languages to `src/translations.ts`:
```typescript
export const translations: Record<Language, Translation> = {
  en: {
    // ...
    newString: 'English text',
  },
  vi: {
    // ...
    newString: 'Vietnamese text',
  },
};
```

3. Use in component:
```jsx
<h1>{t.newString}</h1>
```

### Create a New Component

1. Create file `src/components/MyComponent.tsx`:
```typescript
import { Translation } from '../types';

interface MyComponentProps {
  t: Translation;
  // other props
}

export default function MyComponent({ t }: MyComponentProps) {
  return <div>{t.someString}</div>;
}
```

2. Import and use in page:
```jsx
import MyComponent from '../components/MyComponent';

export default function Home({ t }: HomeProps) {
  return <MyComponent t={t} />;
}
```

### Update Color Theme

Edit `src/index.css` `@theme` block:
```css
@theme {
  --color-primary: #C2185B;      /* primary rose */
  --color-accent: #D4A574;       /* gold accents */
  --color-wine: #4A0E2A;         /* dark wine */
  --color-cream: #FFF8F0;        /* cream background */
}
```

Then use Tailwind color aliases (e.g., `bg-rose-700` maps to `--color-primary`).

---

## Deployment to Vercel

### First Deployment

1. Push to GitHub
2. Import repo in Vercel dashboard
3. Set `VITE_GEMINI_API_KEY` environment variable
4. Deploy (automatic on git push after setup)

### Environment Variables in Vercel

1. Go to Project Settings → Environment Variables
2. Add: `VITE_GEMINI_API_KEY` = `your_api_key`
3. Redeploy for changes to take effect

### SPA Routing

`vercel.json` is pre-configured with SPA rewrites. No additional setup needed.

---

## Troubleshooting

### "GEMINI_API_KEY is undefined" Error

**Problem:** AI features not working in production
**Solution:**
1. Verify `.env.local` has `VITE_GEMINI_API_KEY`
2. Check Vercel project environment variables
3. Make sure key is prefixed with `VITE_` in `.env.local`

### Blank Page After Deploy

**Problem:** Page loads but shows nothing
**Solution:**
1. Check browser console for JavaScript errors
2. Verify `vercel.json` SPA rewrite rules exist
3. Clear browser cache and reload

### Types Error on Build

**Problem:** `npm run lint` reports type errors
**Solution:**
1. Check all component props have TypeScript interfaces
2. Ensure all translations are defined in `src/types.ts`
3. Verify imports use correct file extensions

### Styles Not Appearing

**Problem:** Tailwind classes don't apply
**Solution:**
1. Verify class name exists in Tailwind or `src/index.css`
2. Check custom utilities like `.glass` or `.text-gradient`
3. Rebuild: `npm run build`, then `npm run preview`

### Geolocation Not Working

**Problem:** StoreLocator shows fallback stores
**Solution:**
1. Check browser geolocation permission (browser settings)
2. HTTPS only in production (Vercel handles this)
3. Check browser console for permission denial error

---

## Resources

- **React 19 Docs:** https://react.dev
- **Tailwind CSS v4:** https://tailwindcss.com
- **TypeScript Handbook:** https://www.typescriptlang.org/docs
- **Vite Docs:** https://vitejs.dev
- **Google Gemini API:** https://ai.google.dev
- **Framer Motion:** https://www.framer.com/motion
- **lucide-react Icons:** https://lucide.dev

---

## Getting Help

1. **Read CLAUDE.md** in project root for architecture overview
2. **Check docs/** folder for detailed guides:
   - `project-overview-pdr.md` — Project goals and requirements
   - `code-standards.md` — Coding conventions
   - `system-architecture.md` — Detailed architecture
3. **Search codebase** with Cmd+Shift+F (VS Code)
4. **Run TypeScript check:** `npm run lint`
