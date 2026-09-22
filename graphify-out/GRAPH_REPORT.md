# Graph Report - src  (2026-09-22)

## Corpus Check
- 52 files · ~392,845 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 228 nodes · 458 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Layout, Shell & Chat Widget
- App Shell, Region & Language Providers
- Ambient Background Effects
- About Me & Experience Section
- Tech Stack & Sidebar Data
- Feedback, Quotes & Legal Pages
- Contact, Projects & Ticker
- Skill Section
- Certifications
- Hero 3D Scene
- Work Globe (3D Map)
- Timezone Widget
- Vite Env Types

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 40 edges
2. `useTheme()` - 21 edges
3. `useSectionInView()` - 18 edges
4. `useRegion()` - 9 edges
5. `useActiveSectionContext()` - 7 edges
6. `sideBarLeftSocials` - 5 edges
7. `Certifications()` - 5 edges
8. `Contact()` - 5 edges
9. `NavBar()` - 5 edges
10. `SkillSection()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Certifications()` --calls--> `useSectionInView()`  [EXTRACTED]
  components/Certifications.tsx → assets/lib/hooks.tsx
- `Contact()` --calls--> `useSectionInView()`  [EXTRACTED]
  components/Contact.tsx → assets/lib/hooks.tsx
- `Feedback()` --calls--> `useSectionInView()`  [EXTRACTED]
  components/Feedback.tsx → assets/lib/hooks.tsx
- `ProjectSlider()` --calls--> `useSectionInView()`  [EXTRACTED]
  components/ProjectSlider.tsx → assets/lib/hooks.tsx
- `AboutMe()` --calls--> `useLanguage()`  [EXTRACTED]
  components/AboutMe.tsx → context/language-context.tsx

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "Layout, Shell & Chat Widget"
Cohesion: 0.07
Nodes (34): FooterLinks, sideBarLeftSocials, ChatWidget(), MdBubble(), Message, SUGGESTIONS, useTypewriter(), CustomCursor() (+26 more)

### Community 1 - "App Shell, Region & Language Providers"
Cohesion: 0.10
Nodes (24): App(), LABELS, LANG_REGION, LanguageSwitch(), NEXT, ScrollToAnchor(), CustomNavLinkProps, REGIONS (+16 more)

### Community 2 - "Ambient Background Effects"
Cohesion: 0.10
Nodes (7): AmbientEffect(), Fireflies(), frac(), StarField(), useFireflies(), usePetals(), useStars()

### Community 3 - "About Me & Experience Section"
Cohesion: 0.12
Nodes (17): aboutMeData, experienceData, navLinks, companies, companiesInfo, useSectionInView(), SectionName, AboutMe() (+9 more)

### Community 4 - "Tech Stack & Sidebar Data"
Cohesion: 0.15
Nodes (15): buttonLabels, directionStyles, headerIntroData, heightStyles, sideBarRightMail, skillsDataAI, skillsDataCMS, skillsDataDesign (+7 more)

### Community 5 - "Feedback, Quotes & Legal Pages"
Cohesion: 0.16
Nodes (13): quotesData, feedbackData, BannerProps, BannerQuote(), Feedback(), TestimonialCard, Imprint(), Privacy() (+5 more)

### Community 6 - "Contact, Projects & Ticker"
Cohesion: 0.15
Nodes (12): contactData, liveTickerData, projectsData, toastMessages, Button(), ButtonProps, Contact(), spawnConfetti() (+4 more)

### Community 7 - "Skill Section"
Cohesion: 0.24
Nodes (7): getSkillColor(), getSkillIconSrc(), Skill, SkillCategory, SkillSection(), SkillSectionProps, THEMED_SKILLS

### Community 8 - "Certifications"
Cohesion: 0.43
Nodes (5): CertificationIcons, getCertificationIcon(), certificationsData, certificationsInfo, Certifications()

### Community 10 - "Work Globe (3D Map)"
Cohesion: 0.33
Nodes (3): Globe, Pin, PINS

### Community 11 - "Timezone Widget"
Cohesion: 0.67
Nodes (3): CITIES, fmt(), TimezoneWidget()

## Knowledge Gaps
- **48 isolated node(s):** `skillsDataCMS`, `buttonLabels`, `BannerProps`, `ButtonProps`, `Message` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLanguage()` connect `Feedback, Quotes & Legal Pages` to `Layout, Shell & Chat Widget`, `App Shell, Region & Language Providers`, `About Me & Experience Section`, `Tech Stack & Sidebar Data`, `Contact, Projects & Ticker`, `Skill Section`, `Certifications`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Why does `useTheme()` connect `Layout, Shell & Chat Widget` to `App Shell, Region & Language Providers`, `About Me & Experience Section`, `Tech Stack & Sidebar Data`, `Contact, Projects & Ticker`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `useRegion()` connect `App Shell, Region & Language Providers` to `Layout, Shell & Chat Widget`, `Ambient Background Effects`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `skillsDataCMS`, `buttonLabels`, `BannerProps` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Layout, Shell & Chat Widget` be split into smaller, more focused modules?**
  _Cohesion score 0.06972789115646258 - nodes in this community are weakly interconnected._
- **Should `App Shell, Region & Language Providers` be split into smaller, more focused modules?**
  _Cohesion score 0.09879032258064516 - nodes in this community are weakly interconnected._
- **Should `Ambient Background Effects` be split into smaller, more focused modules?**
  _Cohesion score 0.09538461538461539 - nodes in this community are weakly interconnected._