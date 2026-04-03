# Code Standards & Guidelines

## TypeScript & JavaScript

### General Principles
- **Strict Mode:** TypeScript strict mode enabled
- **No `any` Types:** Always type props, state, and return values
- **No `var`:** Use `const` (preferred) or `let` only
- **Semicolons:** Required (Vite default)

### Component Structure

**File Naming:** Use PascalCase for React components (e.g., `ProductCard.tsx`, `AIStudio.tsx`)

**Component Template:**
```typescript
import { useState } from 'react';
import { motion } from 'motion/react';
import { Translation } from '../types';
import { SomeIcon } from 'lucide-react';

interface ComponentNameProps {
  t: Translation;
  // other props
}

export default function ComponentName({ t }: ComponentNameProps) {
  // hooks first
  const [state, setState] = useState(/* */);

  // handlers
  const handleEvent = () => {
    // implementation
  };

  // render
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
}
```

### Props & State

1. **Define Props Interface:** Always use explicit interface extending component signature
   ```typescript
   interface HeaderProps {
     lang: Language;
     setLang: (lang: Language) => void;
     t: Translation;
   }
   ```

2. **State Threading:** Pass state down as props, callbacks up
   - No Redux/Context (keep it simple for app scope)
   - Exceptions: Animation state can be local

3. **Derived State:** Compute in render, not state
   ```typescript
   // Good
   const activeCategory = products.filter(p => p.category === selected);

   // Avoid
   const [activeProducts, setActiveProducts] = useState([]);
   ```

### Type Safety

1. **Import Types from `src/types.ts`:**
   - `Language` — `'en' | 'vi'`
   - `Product` — `{ id, name, price, image, category, description }`
   - `Translation` — all i18n keys

2. **Use Union Types for Strings:**
   ```typescript
   type Category = 'skincare' | 'makeup' | 'fragrance';
   // NOT: category: string
   ```

3. **Avoid Optional Chaining on Unknown Objects:**
   ```typescript
   // Define the shape first
   interface ApiResponse {
     data: Store[];
     error?: string;
   }
   ```

---

## React Patterns

### Hooks Usage

1. **useState:** For component-local state (forms, UI flags)
2. **useEffect:** For side effects (API calls, subscriptions)
   - Always include dependency array
   - Clean up subscriptions (return cleanup function)
3. **useRef:** For DOM refs, mutable counters (avoid state)
4. **useCallback:** Only if memoization is proven necessary
5. **useMemo:** Only if computation is expensive

### Lazy Loading

**AIStudio lazy-load pattern:**
```typescript
// In App.tsx
const AIStudio = lazy(() => import('./pages/AIStudio'));

// In route
<Suspense fallback={<LoadingSpinner />}>
  <AIStudio t={t} />
</Suspense>
```

### Intersection Observer Pattern

**StoreLocator example:**
```typescript
const sectionRef = useRef<HTMLElement>(null);
const hasFetched = useRef(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !hasFetched.current) {
        hasFetched.current = true;
        fetchData();
        observer.disconnect();
      }
    },
    { rootMargin: '200px' }
  );
  observer.observe(sectionRef.current);
  return () => observer.disconnect();
}, []);
```

---

## Styling Guidelines

### Tailwind CSS v4

1. **Utility Classes:** Prefer Tailwind utilities over custom CSS
   ```jsx
   <div className="flex items-center justify-between gap-4 rounded-lg p-4">
     {/* Good: clear, composable, no custom CSS */}
   </div>
   ```

2. **Custom Classes:** Only for repeated patterns
   ```css
   .glass {
     @apply bg-white/70 backdrop-blur-md border border-white/20;
   }
   ```

3. **Theme Colors:** Use theme variables, not hardcoded hex
   ```jsx
   // Good
   <div className="bg-rose-700 text-white">
     {/* Uses --color-primary (#C2185B) via rose-700 */}
   </div>

   // Avoid
   <div style={{ color: '#C2185B' }}>
   ```

4. **Responsive Classes:** Mobile-first approach
   ```jsx
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
     {/* 1 column mobile, 2 tablet, 3 desktop */}
   </div>
   ```

### Color Palette

Always use these colors consistently:

| Use Case | Tailwind | Hex |
|----------|----------|-----|
| Primary buttons, highlights | `rose-700` | #C2185B |
| Secondary accents | `amber-400` / `yellow-400` | #D4A574 (approx) |
| Text emphasis | `rose-600`, `rose-800` | Variations |
| Backgrounds | `bg-[#FFF8F0]` | Cream |
| Glass overlays | `bg-white/70 backdrop-blur-md` | Frosted |

### Text Gradient

Use `.text-gradient` utility for gradient text:
```jsx
<h1 className="text-gradient">Luxury Cosmetics</h1>
```

Defines: `from-rose-700 to-rose-500` (deep rose gradient)

---

## i18n & Translations

### Adding New Strings

1. **Add to `src/types.ts` `Translation` interface:**
   ```typescript
   interface Translation {
     hero: string;
     products: string;
     newFeature: string;  // Add here
   }
   ```

2. **Add to `src/translations.ts`:**
   ```typescript
   export const translations: Record<Language, Translation> = {
     en: {
       hero: 'Discover...',
       products: 'Browse...',
       newFeature: 'English text',
     },
     vi: {
       hero: 'Khám phá...',
       products: 'Duyệt...',
       newFeature: 'Vietnamese text',
     },
   };
   ```

3. **Use in component:**
   ```jsx
   <h1>{t.newFeature}</h1>
   ```

### Best Practices

- Keep translations concise (under 80 chars for buttons)
- Use sentence case for headers, lowercase for UI labels
- Test both languages in UI to prevent text overflow

---

## Component Organization

### Page Components (`src/pages/`)
- Top-level route components
- Handle route-specific logic
- Import and compose smaller UI components

### Reusable Components (`src/components/`)
- Standalone, self-contained UI blocks
- Accept props for configuration
- No direct route logic

### Utility Functions (if needed)
- Place in `src/utils/` (create if doesn't exist)
- Pure functions, no side effects
- Export as named exports

---

## Error Handling

### API Errors

Always provide fallback data and user feedback:
```typescript
const fetchStores = async () => {
  try {
    const response = await api.call();
    setStores(response.data);
  } catch (err) {
    console.error('Fetch error:', err);
    setError('Unable to load stores. Showing alternatives.');
    setStores(fallbackStores);
  } finally {
    setIsLoading(false);
  }
};
```

### User Feedback

1. **Loading State:** Show spinner or skeleton
2. **Error State:** Display error message, offer retry button
3. **Empty State:** Explain why data is missing

---

## Performance Checklist

- [ ] No `console.log()` in production code
- [ ] Lazy-load heavy routes (AIStudio, etc.)
- [ ] Use IntersectionObserver for below-fold content
- [ ] Preload critical resources (fonts, images)
- [ ] Optimize images (use `<picture>` for srcset)
- [ ] No unnecessary re-renders (check `useCallback` deps)
- [ ] No blocking scripts in `<head>`

---

## Testing & Debugging

### TypeScript Validation
```bash
npm run lint  # Runs tsc --noEmit (type check only)
```

### Build Verification
```bash
npm run build  # Check for compilation errors
npm run preview  # Preview production build locally
```

### Common Issues

1. **Type errors on props:** Ensure interface matches component signature
2. **Unused imports:** Remove or prefix with `_`
3. **Missing return statement:** Routes must return valid JSX
4. **Stale closure in useEffect:** Add missing dependencies to array

---

## File Checklist Before Commit

- [ ] TypeScript compiles without errors (`npm run lint`)
- [ ] No `console.log()`, `debugger`, or test comments
- [ ] All props are typed with interfaces
- [ ] Components receive required i18n translations (`t`)
- [ ] Responsive design tested on mobile/tablet
- [ ] Error states handled with fallback UI
- [ ] Tailwind classes only, no inline styles (except dynamic values)
- [ ] Accessibility: buttons accessible, images have alt text

---

## Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `ProductCard.tsx`, `AIStudio.tsx` |
| Functions | camelCase | `handleAddToCart()`, `fetchStores()` |
| Constants | UPPER_SNAKE_CASE | `API_URL`, `DEFAULT_LANGUAGE` |
| CSS Classes | kebab-case | `.glass`, `.text-gradient` |
| Props | camelCase | `onAddToCart`, `activeCategory` |
| Types/Interfaces | PascalCase | `Product`, `Translation`, `Language` |

---

## Resources

- **React Docs:** https://react.dev
- **Tailwind CSS v4:** https://tailwindcss.com
- **TypeScript Handbook:** https://www.typescriptlang.org/docs
- **Framer Motion:** https://www.framer.com/motion
- **lucide-react Icons:** https://lucide.dev
