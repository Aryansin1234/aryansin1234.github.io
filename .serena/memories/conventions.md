# Conventions

- Framer Motion `AnimatePresence` + `motion.div` for all animated entry/exit
- Region-aware colors always via CSS vars (never hardcoded hex)
- `glass-card` class for card surfaces; `--glass-border`, `--glass-bg`, `--accent` etc.
- Multi-language: `t({de, en, ja})` from `useLanguage()`
- Slugs: `slugify(title)` from `src/assets/lib/slug.ts`
- `IN_VIEW = { once: true, margin: "-80px" }` pattern for scroll animations
- Components are `.tsx` functional components with explicit `React.FC` typing
- Tailwind utility classes; custom CSS in `src/index.css` for complex patterns
- `no-scrollbar` / `scrollbar-hide` utilities for overflow containers
- Spring transitions: `type: "spring", stiffness: 340, damping: 28` is standard palette panel spring
