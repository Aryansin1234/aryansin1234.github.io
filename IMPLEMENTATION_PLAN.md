# Portfolio — Premium Global Edition · Implementation Plan

> **Stack baseline:** React 18 · TypeScript · Vite · Tailwind · Framer Motion · GSAP (installed) · Swiper  
> **New deps required:** listed per phase, justified against ponytail ladder  
> **Mobile-first rule:** every component spec'd for 375px → 768px → 1024px → 1440px → 1920px+

---

## Status Legend
- ✅ Shipped
- 🔜 Next
- ⬜ Pending

---

## ✅ Phase 0 — Foundation Fixes

### 0A · Smooth Scroll — `lenis` ✅
Installed + wired into `main.tsx` with `autoRaf: true`. Removed `scroll-behavior: smooth` from CSS.

### 0B · Design Token Expansion ✅
35 CSS custom properties added to `:root` in `index.css`:
- Fluid typography scale (`--text-xs` → `--text-hero` using `clamp()`)
- Fluid spacing scale (`--space-xs` → `--space-xl`)
- Glassmorphism tokens (`--glass-bg`, `--glass-border`, `--glass-blur`)
- Premium shadow tokens + region glow
- `--accent` and `--primary` theme tokens

### 0C · Global Mobile Layout Audit ✅
Fixed across all components:
- `HeaderIntro`: description visible on mobile, avatar correct at all breakpoints, alt text fixed
- `SkillSection`: `max-sm:grid-cols-2` added
- `NavBar` mobile: icon size reduced, padding tightened for 375px
- `AboutMe`: `lg:pl-20` instead of hardcoded `pl-20`
- `Experience`: `md:px-16` intermediate step added

---

## ✅ Phase 1 — Premium Visual Identity

### 1A · Culture-Adaptive Theme System ✅
- `src/context/region-context.tsx` — Region type, auto-detect from `navigator.language`, `localStorage` persist
- `src/components/RegionSwitch.tsx` — `TbWorld` icon button, click-toggle dropdown, outside-click close, `z-[9999]`
- `src/index.css` — `[data-region]` CSS attribute selectors for Sakura/Nordic/Alpine/Default
- `src/App.tsx` — `RegionContextProvider` wired
- `src/components/NavBar.tsx` — RegionSwitch added to desktop + mobile nav

**Themes:**
| Theme | Region | Accent | Primary |
|-------|--------|--------|---------|
| Sakura | Japan | `#ff6b9d` | `#c9a8c0` |
| Nordic | SE·NO·DK·FI·NL | `#88c0d0` | `#7fb5b0` |
| Alpine | DE·CH·AT | `#a3c4e0` | `#7b9ec7` |
| Default | Global | `#ff6a3d` | `#9daaf2` |

### 1B · Glassmorphism Card Upgrade ✅
`.glass-card` utility in `index.css` — `rgba` bg + `backdrop-filter` + 1px border + glow on hover.  
Applied to: Experience tabs, Experience info panel, AboutMe Swiper slides, ProjectSlider desktop + mobile cards.

### 1C · Typography Refinement ⬜
Noto Sans JP for Sakura region — skipped for now, add when Japanese language (Phase 10) ships.

---

## ✅ Phase 2 — Cultural Hero & Greeting

### 2A · Locale-Aware GSAP Typewriter ✅
`HeaderIntro.tsx` — GSAP `TextPlugin` typewriter sequence on mount:
1. Greeting types in locale language (`はじめまして` / `Hallo` / `Hej` / `Hei` / `Hoi` / `Hi`)
2. Comma + name types in (`Aryanです` / `ich bin Aryan` / etc)
3. Flag emoji bounces in (`gsap spring` ease)

Supports: `ja`, `de`, `nl`, `sv`, `no`, `nb`, `da`, `fi`, `en` (fallback).

### 2B · Avatar Gradient Ring ✅
CSS `::before` pseudo-element with `conic-gradient(--accent, --primary)` — ring spins, image stays still.  
`prefers-reduced-motion` respected. Works at all breakpoints.

---

## ✅ Phase 3 — 3D Hero Scene

R3F (`@react-three/fiber` v8 + `@react-three/drei`) installed.  
`src/components/Hero3D.tsx` — 6 tech icons (Docker, AWS, Python, Terraform, Linux, GitHub) orbit a central sphere with `conic-gradient` ring. Lazy-loaded, mobile skips 3D entirely.  
**Note:** Hero3D built and available, but kept out of hero layout after design review — can be placed as background or standalone section on request.

---

## ✅ Phase 4 — "Where I Want to Work" Globe

`npm install react-globe.gl` done.  
**New file:** `src/components/WorkGlobe.tsx`  
8 city pins: Tokyo · Berlin · Amsterdam · Stockholm · Zurich · Oslo · Copenhagen · Dublin  
Click pin → slide-in glass card with personal note, top companies.  
Mobile: horizontal scrollable cards (no WebGL).  
Lazy-loaded. Placed between TechStack and Projects in `Home.tsx`.

---

## ✅ Phase 5 — Particle Ambience per Theme

Zero new deps. **New file:** `src/components/AmbientEffect.tsx`

| Region | Effect |
|--------|--------|
| Sakura | Falling cherry blossom petals (CSS keyframes, 14 elements) |
| Nordic | Aurora ribbon (3 SVG sine paths) |
| Alpine | Sparse snow (8 dots, low opacity) |
| Default | Nothing |

`prefers-reduced-motion` → static. Wired into `Home.tsx` above Layout.

---

## ✅ Phase 6 — 3D Project Cards

**File:** `src/components/ProjectSlider.tsx`  
Desktop: mouse-move tilt (CSS `perspective: 1000px` + JS tilt calc, max 6°) via `tilts` state map + `handleMouseMove`/`resetTilt`.

---

## ✅ Phase 7 — Live Timezone Widget

**New file:** `src/components/TimezoneWidget.tsx`  
Shows: IST (🇮🇳) + visitor's local time + 6 target-city clocks (Tokyo, Berlin, Amsterdam, Stockholm, Oslo, Zurich).  
Updates every 60s via `setInterval`. Native `Intl.DateTimeFormat`, zero deps.  
Wired into `src/components/SideBarRight.tsx`.

---

## ✅ Phase 8 — Micro-interactions & Polish

### 8A · Custom Cursor ✅
`src/components/CustomCursor.tsx` — outer ring (lags, `--accent` color) + inner dot (snaps). `mix-blend-mode: difference`. Expands on hover over interactive elements. Returns `null` on touch devices. Wired into `Home.tsx`.

### 8B · Scroll Progress Bar ✅
`ScrollProgress.tsx` now uses `var(--accent)` — reacts to region theme change.

### 8C · Contact Form Confetti ✅
`spawnConfetti()` in `Contact.tsx` — 28 DOM particles burst from submit button on success. Pure JS, no deps.

### 8D · Nav Pill Animation ✅
`NavBar.tsx` — `motion.div layoutId="nav-pill"` slides under active nav item with spring physics.

---

## ✅ Phase 9 — "Why This Country" Section

**New file:** `src/components/WhyCountries.tsx`  
8 flag tabs (Japan · Germany · Netherlands · Sweden · Norway · Singapore · Portugal · Ireland).  
Click → glass card with personal note (EN + DE). Placed after `AboutMe` in `Home.tsx`.

---

## ✅ Phase 10 — Japanese Language Support

`language-context.tsx` extended to `"EN" | "DE" | "JA"` with 3-way cycle toggle.  
`t({ de, en, ja? })` helper — falls back to `en` if no `ja` string provided.  
`LanguageSwitch.tsx` redesigned — shows current lang + next lang pill button.  
`headerIntroData` in `data.tsx` — `ja` strings added for title, subtitle, description, button labels.  
`HeaderIntro.tsx` uses `t()` throughout.  
Noto Sans JP loaded on-demand (dynamic `<link>` injection, only when JA active).  
`html.JA` CSS rule applies `--font-ja` to text elements.

---

## Performance Budget

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 88 mobile, ≥ 95 desktop |
| LCP | < 2.5s on 4G |
| Total JS gzipped | < 400kb |

---

## Remaining Dependencies

```bash
npm install @splinetool/react-spline   # Phase 3
npm install react-globe.gl             # Phase 4
```

---

## What This Portfolio Will Feel Like

A recruiter in Tokyo opens it → browser locale is `ja` → Sakura theme activates → greeting types `はじめまして、Aryanです` → cherry blossoms drift in background → they scroll and find a globe with a Tokyo pin → they click it → they read "monozukuri is how I already think about pipelines."

They forward it before finishing the page.

---

*Delete after all phases ship. Plan belongs in git history, not the repo.*
