# Reference templates

Concrete files the generator **adapts** into a person's project — copy the shapes and patterns,
never a person's data. They are written for Next.js 15 (App Router) + React 19 + Tailwind v4.

| File | Purpose | Spec tasks |
|------|---------|-----------|
| `lib/theme.ts` | `Theme` type + `themeCssVars()` — a look as data | site-scaffold |
| `content/theme.ts` | the **chosen** theme (written by the selector) + `themes[]` for the selector | design-selector |
| `components/ThemeStyle.tsx` | injects a theme's values as CSS variables | site-scaffold |
| `components/ThemeSwitcher.tsx` | **dev-only** selector UI (flip variants, Choose) | design-selector |
| `app/api/choose-theme/route.ts` | **dev-only** write-back: persists the pick to `content/theme.ts` | design-selector |
| `app/globals.css` | `@import "tailwindcss"` + `@theme` mapping tokens → CSS vars + base layers | site-scaffold |
| `lib/filter.ts` | pure `filterAndSort` for large collections | site-scaffold |
| `components/EmailLink.tsx` | client-side email obfuscation | site-scaffold |
| `content/types.ts` | example interfaces + a closed facet enum | site-scaffold |

## How the theme system works (why live switching is instant)

`@theme` in `globals.css` maps Tailwind tokens (e.g. `--color-paper`) to **CSS variables**
(`var(--paper)`). The *values* of those variables are injected at runtime by `ThemeStyle` from a
`Theme` object. Switching themes just re-injects different values — no rebuild, no restart. The
dev-only `ThemeSwitcher` flips between `themes[]`; **Choose** POSTs to `/api/choose-theme`, which
writes the picked theme into `content/theme.ts` as the locked default. Strip `ThemeSwitcher` and the
API route from the production build.
