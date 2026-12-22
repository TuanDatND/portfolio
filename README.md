# Tuan Dat — Java Backend & Distributed Systems Portfolio

Personal portfolio of **Nguyễn Đình Tuấn Đạt** — Software Engineering student at FPT University HCM specializing in **Java (21/25)**, **Spring Boot**, **event-driven architecture**, **concurrency control**, and **AWS / Azure cloud infrastructure**.

**Live Site**: [portfolio.tuandat.space](https://portfolio.tuandat.space)

![Nguyen Dinh Tuan Dat — Portfolio Preview](public/og-image.png)

---

## Highlights

- **Dark Cosmic Editorial UI** — Minimal obsidian aesthetic (`#0a0a0a`) paired with steel-blue accents (`#89AACC → #4E85BF`), `Instrument Serif` display typography, `Inter` body text, and `JetBrains Mono` technical metrics.
- **Seamless Dual-Video Cosmic Loop** — Self-hosted `/cosmic-bg.mp4` rendered through a dual-video crossfade controller (`CosmicVideo`) for zero-stutter looping across Hero and Footer.
- **Interactive Architecture Bento Grid** — Asymmetric 12-column showcase with custom inline SVG architecture diagrams and deep-dive case study modals for **Memora** (4-microservice RAG platform), **OmniPOS** (offline-first production POS), **Polaris** (multi-tenant container control plane), and **Kitchen Hub** (AWS Multi-AZ).
- **GSAP Motion & Scroll Choreography** — Smooth hero entrance timeline, ScrollTrigger pinned parallax section for 6 core engineering pillars, and infinite footer marquee.
- **Single-Source Data Layer** — All projects, metrics, work experience, certifications, and links live in `src/data/portfolio.ts` for effortless updates.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) · React 19 · TypeScript
- **Styling**: Tailwind CSS v4 · `next/font/google` (`Inter`, `Instrument Serif`, `JetBrains Mono`)
- **Animation**: GSAP 3 + ScrollTrigger
- **Icons**: Lucide React

---

## Project Structure

```text
├── public/
│   ├── cosmic-bg.mp4                 # Self-hosted cosmic vortex loop
│   └── og-image.png                  # 1200x630 LinkedIn / OpenGraph & README banner
└── src/
    ├── app/
    │   ├── globals.css               # Design tokens, animations & reveal styles
    │   ├── layout.tsx                # Fonts & SEO / OpenGraph metadata
    │   └── page.tsx                  # Main page composition & scroll reveal
    ├── components/
    │   ├── ArchitectureDiagram.tsx   # Custom SVG diagrams for all 4 systems
    │   ├── CosmicVideo.tsx           # Seamless dual-video crossfade loop
    │   ├── EngineeringCraft.tsx      # Pinned parallax 6-pillar technical arsenal
    │   ├── ExperienceSection.tsx     # Expandable work, education & certifications
    │   ├── Hero.tsx                  # Cosmic hero with rotating roles & GSAP entrance
    │   ├── Navbar.tsx                # Floating glass pill navigation
    │   ├── Preloader.tsx             # Once-per-session skippable intro loader
    │   ├── ProjectsBento.tsx         # Bento grid + interactive Case Study modals
    │   └── StatsAndFooter.tsx        # Production KPIs, marquee & 1-click email/Gmail
    └── data/
        └── portfolio.ts              # Centralized CV & project data
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

---

## Contact

- **Email**: [tuandatnd.dev@gmail.com](mailto:tuandatnd.dev@gmail.com)
- **GitHub**: [github.com/TuanDatND](https://github.com/TuanDatND)
- **LinkedIn**: [linkedin.com/in/tuandatnguyendinh](https://www.linkedin.com/in/tuandatnguyendinh/)
