<div align="center">

# Dev Sphere — Aryan Singh's Portfolio

**DevOps Engineer · Cloud Architect · Automation Enthusiast**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-creative--portfolio--bay.vercel.app-ff6a3d?style=for-the-badge&logo=vercel&logoColor=white)](https://creative-portfolio-bay.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## About

A modern, performant developer portfolio built to showcase my journey in DevOps, cloud infrastructure, and systems engineering. Designed with smooth animations, bilingual support (EN/DE), dark/light theming, and a clean modular architecture — production-ready from day one.

---

## Features

- **Framer Motion animations** — fluid page transitions and scroll-triggered reveals
- **Dark / Light theme** — persisted via `localStorage`, respects system preference
- **Bilingual (EN / DE)** — full language switching via React Context
- **EmailJS contact form** — direct email delivery without a backend
- **Swiper project slider** — touch-friendly, keyboard-accessible
- **GSAP scroll animations** — parallax and banner quote effects
- **GZIP compression** — production bundles compressed via `rollup-plugin-gzip`
- **ESLint + TypeScript strict mode** — zero lint warnings enforced at build time
- **0 vulnerabilities** — all dependencies audited and up to date

---

## Tech Stack

| Category | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite 6 |
| **Styling** | Tailwind CSS, PostCSS, Custom CSS Variables |
| **Animation** | Framer Motion, GSAP |
| **Routing** | React Router DOM v6 |
| **Contact** | EmailJS Browser |
| **UI Components** | Swiper, React Tooltip, React Toastify, Reactjs Popup |
| **Icons** | React Icons v5 |
| **Linting** | ESLint 8, @typescript-eslint v8 |
| **Build** | Vite 6, Rollup, GZIP compression |

---

## Projects Showcased

### FuseVault
Custom encrypted FUSE filesystem in C with transparent per-file AES-256-CBC envelope encryption, Argon2id key derivation, tamper-evident SHA-256 hash-chained audit log, and an interactive animated TUI — fully containerized in Docker.

### Neuro Detect
Dockerized Flask application for brain tumor detection using EfficientNetB3, deployed on AWS with Kubernetes, Terraform-provisioned infrastructure, and a Jenkins CI/CD pipeline.

### Dev Sphere
This portfolio itself — React 18 + TypeScript + Vite + Tailwind CSS with Framer Motion animations, theme switching, multi-language support, and EmailJS integration.

### Learning Labs
Comprehensive e-learning platform with React + Node.js, featuring personalized learning paths, interactive quizzes, real-time collaboration, and MongoDB + Redis for scalable performance.

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Aryansin1234/Creative-Portfolio.git
cd Creative-Portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── assets/
│   ├── icons/          # SVG icons & certification icon helpers
│   ├── img/            # Project images & profile photo
│   ├── fonts/          # Poppins font variants (woff2)
│   └── lib/            # All data — projects, skills, certs, experience
├── components/         # All UI components
├── context/            # Theme, Language & Active Section contexts
├── hooks/              # Custom hooks (quote animation, etc.)
├── layout/             # Root layout wrapper
└── pages/              # Home page
```

---

## Environment Variables

Create a `.env` file in the root for EmailJS integration:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Certifications

AWS Solutions Architect · CKA · CKAD · Terraform Associate · Vault Associate · AWS DevOps Professional · AWS Security Specialty · RHCE · Anthropic Claude AI Developer

---

<div align="center">

Built by **Aryan Singh** — [LinkedIn](https://www.linkedin.com/in/aryansingh1312) · [GitHub](https://github.com/Aryansin1234) · [aryansin2468@gmail.com](mailto:aryansin2468@gmail.com)

</div>
