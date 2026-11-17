# Sumedh — Personal Portfolio

A polished, responsive personal portfolio built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- **Earthy, Nature-Inspired Visual Design:** Forest pine (`#1e3d2b`), warm sage (`#53755f`), leaf-green accents (`#2e7d4d` / `#4ade80`), and warm amber highlights with high text contrast.
- **Glass-morphism Surface Cards:** Tasteful glass-like panels with `backdrop-filter: blur`, gentle border outlines, soft natural shadows, and restrained hover effects.
- **Light & Dark Theme Modes:**
  - Auto-detects visitor system preference on initial visit.
  - Persists preference in `localStorage`.
  - Zero-flash initial load via an inline pre-hydration script in `<head>`.
  - Accessible theme toggle with dynamic icons, accessible labels, and smooth transitions.
- **Responsive Navigation:**
  - Sticky glass header with "Sumedh" brand and smooth section jumps (`#about`, `#projects`, `#contact`).
  - Mobile-optimized sliding menu drawer with touch-friendly targets.
- **Subtle Motion & Accessibility:**
  - Name fade-in animation on hero entry.
  - Full `@media (prefers-reduced-motion)` overrides for all animations and transitions.
  - Visible keyboard focus rings (`focus-ring`), semantic HTML elements, descriptive ARIA attributes, and a skip-to-content link.
- **Three Feature Highlights Grid:**
  - **Projects:** Direct showcase of Clairfiinance, ASHA-dhwani, and C Terminal Game.
  - **Links:** Instagram, LinkedIn, and GitHub connections.
  - **Institute:** Official affiliation with Bengaluru Institute of Technology.
- **Complete Sections:**
  - **Hero:** Main heading, tagline (“Don’t go with the flow”), natural 94-word first-person introduction, and quick-jump actions.
  - **About (`#about`):** Academic journey at Bengaluru Institute of Technology, philosophy, and structured skill breakdown (Java, C, HTML, CSS, Web Dev, Game Dev).
  - **Projects (`#projects`):** Detailed repository cards, category badges, tags, GitHub links, and description placeholders.
  - **Contact (`#contact`):** Direct email (`sumedh.rao08@gmail.com`), one-click email copy button with status indicator, mailto trigger, and social profile links.

---

## 🛠️ Project Structure

```
Portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css         # Nature palette CSS variables & glass-panel utilities
│   │   ├── layout.tsx          # Root layout, theme script, SEO metadata, skip link
│   │   ├── page.tsx            # Main page assembling all sections
│   │   └── icon.svg            # Custom nature leaf favicon
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky responsive header with mobile drawer
│   │   ├── ThemeToggle.tsx     # Light/Dark mode switcher
│   │   ├── Hero.tsx            # Hero with fade-in name & natural intro
│   │   ├── FeatureCards.tsx    # 3-column highlight cards (Projects, Links, Institute)
│   │   ├── AboutSection.tsx    # Academic journey, philosophy, learning focus
│   │   ├── ProjectsSection.tsx # Detailed repository showcase cards
│   │   ├── ContactSection.tsx  # Email copy, compose link, and social profiles
│   │   ├── Footer.tsx          # Nature leaf branding, tagline, and back-to-top link
│   │   └── Icons.tsx           # Accessible SVGs for GitHub, LinkedIn, Instagram
│   ├── data/
│   │   └── portfolioData.ts    # Centralized portfolio content & metadata
│   └── types/
│       └── index.ts            # TypeScript interfaces
├── package.json
├── tsconfig.json
├── postcss.config.mjs
└── eslint.config.mjs
```

---

## 🚀 Development & Build Scripts

- **Development server:**
  ```bash
  npm run dev
  ```
- **Production build:**
  ```bash
  npm run build
  ```
- **Production server:**
  ```bash
  npm run start
  ```
- **Code linting:**
  ```bash
  npm run lint
  ```
