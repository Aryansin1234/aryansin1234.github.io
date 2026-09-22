# Core

React/TS creative portfolio (Aryan Singh). Vite + Tailwind + Framer Motion.

## Source map
- `src/App.tsx` — root router. Wraps all context providers + Preloader + CommandPalette + Routes
- `src/pages/` — `Home.tsx`, `CaseStudy.tsx`
- `src/components/` — all UI components. See `mem:components` for key ones
- `src/context/` — `theme-context`, `language-context`, `region-context`, `active-section-context`
- `src/assets/lib/data.ts` — `projectsData`, `navLinks`, `sideBarLeftSocials`
- `src/assets/lib/caseStudyData.ts` — per-project case study content
- `src/assets/lib/slug.ts` — `slugify()`
- `src/index.css` — all CSS vars, region themes, glass-card, iris-panel, ambient animations

## Region system
4 regions: `default` (orange/blue), `sakura` (pink/Japan), `nordic` (teal/Scandinavia), `alpine` (blue/DACH).
CSS vars `--accent`, `--primary`, `--region-glow` etc. set via `[data-region="…"]` on `<html>`.
Context: `src/context/region-context.tsx` → `useRegion()`

## Theme
dark/light via `.dark` class on `<html>`. Context: `src/context/theme-context.tsx` → `useTheme()`

## Language
EN / DE / JA. Context: `src/context/language-context.tsx` → `useLanguage()` / `t({de,en,ja})`

## Invariants
- All CSS custom props consumed via `var(--…)` — don't hardcode region colors
- `glass-card` utility class for cards (defined in index.css)
- Routes: `/` = Home, `/projects/:slug` = CaseStudy, `/imprint` `/privacy` = Home
