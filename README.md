# CodeHurdle — Landing Page

> **An original redesign** of a DSA, Competitive Programming, and Technical Interview Prep platform landing page. Built as a senior-engineer showcase project using Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui primitives, Framer Motion, Aceternity UI, and React Bits. All copy, statistics, testimonials, and mock data are **illustrative placeholders** for demonstration purposes.

---

## 🎬 Recorded Walkthrough Video & Demo

[![CodeHurdle Landing Page Walkthrough](./public/walkthrough.webp)](./public/walkthrough.mp4)

- **Recorded Walkthrough MP4 Video**: [`public/walkthrough.mp4`](./public/walkthrough.mp4) (Full browser interaction demonstrating the Hero section, React Bits heading shimmer, JudgeRunner test ticks, Spotlight card hover, scroll-triggered skill metrics, FAQ tabs/accordion, and CTA border gradient).
- **Recording Script**: See [WALKTHROUGH_SCRIPT.md](./WALKTHROUGH_SCRIPT.md) for the timestamped video presentation outline.

---

## ⚡ Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/codehurdle.git

# 2. Navigate to the project folder
cd codehurdle-landing

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 📁 Folder Structure Explanation

```
codehurdle-landing/
├── app/
│   ├── favicon.ico               → Browser tab icon
│   ├── globals.css               → Design tokens, Tailwind v4 @theme, reduced-motion rules
│   ├── layout.tsx                → Root layout: Google Fonts, metadata, SEO
│   └── page.tsx                  → Page composition — clean section assembly
│
├── components/
│   ├── motion/                   → 🎥 Motion Components & Animation Wrappers
│   │   ├── animated-heading.tsx  → React Bits wrapper: CSS keyframe shimmer for key phrases
│   │   ├── hero-backdrop.tsx     → Aceternity UI wrapper: SVG beams & dot-grid atmosphere
│   │   ├── judge-runner.tsx      → Bespoke Framer Motion mock IDE test-runner card
│   │   ├── reveal-on-scroll.tsx  → Framer Motion scroll entrance wrapper (fade + slide)
│   │   └── spotlight-card.tsx    → React Bits wrapper: CSS radial spotlight on active hover
│   │
│   ├── sections/                 → 🧩 Page Section Layout Modules
│   │   ├── header.tsx            → Sticky header with backdrop blur & mobile menu
│   │   ├── hero.tsx              → Hero section (Backdrop, Headline, CTAs, JudgeRunner)
│   │   ├── features.tsx          → 8-card responsive feature grid with Spotlight hover
│   │   ├── mock-interview.tsx    → Two-column section with animated skill progress bars
│   │   ├── why-choose.tsx        → Category comparison matrix
│   │   ├── testimonials.tsx      → 3-card static testimonial grid
│   │   ├── faq.tsx               → Tabbed category selector + Accordion panels
│   │   ├── cta.tsx               → Full-bleed amber CTA with hover border gradient
│   │   └── footer.tsx            → Semantic footer with link columns
│   │
│   ├── shared/                   → 🔄 Reusable Cross-Section Components
│   │   ├── section-heading.tsx   → Eyebrow + title + subtitle section header
│   │   └── stat-card.tsx         → Metric card component with amber-dim variant
│   │
│   └── ui/                       → 🛠️ Structural UI Primitives (shadcn/ui via 21st.dev)
│       ├── accordion.tsx         → Accessible WAI-ARIA expand/collapse panel
│       ├── badge.tsx             → Mono-font token-mapped status chip
│       ├── button.tsx            → CVA-based CTA button (default, outline, ghost, success)
│       ├── card.tsx              → Composable dark surface glass card
│       └── tabs.tsx              → Keyboard-navigable ARIA tab strip
│
├── lib/
│   ├── data.ts                   → Centralized site content: copy, stats, features, FAQs
│   └── utils.ts                  → cn() helper (clsx + tailwind-merge)
│
├── types/
│   └── index.ts                  → TypeScript interfaces for data models
│
├── public/
│   └── walkthrough.webp          → Recorded walkthrough video animation asset
│
├── tailwind.config.ts            → Tailwind color & typography tokens
├── next.config.ts                → Turbopack configuration
└── tsconfig.json                 → Strict TypeScript configuration
```

### Why Sections / Motion / Shared / UI are Separated

1. **`components/ui/`**: Sourced from **shadcn/ui (21st.dev registry)**. Stays strictly **structural and accessible** — zero decorative animations live inside these files.
2. **`components/motion/`**: Isolated animation wrappers. Upstream animation sources (**React Bits**, **Aceternity UI**, **Framer Motion**) are wrapped here so section components never import external motion libraries directly. If an animation library changes, only the wrapper file is modified.
3. **`components/sections/`**: High-level page composition blocks. Assembles UI primitives and motion wrappers into feature-complete page sections.
4. **`components/shared/`**: Reusable modules shared across multiple sections (e.g., `StatCard`, `SectionHeading`).

---

## 🛠️ Libraries Used & Rationale

| Library | Section / File | Why Chosen |
|---------|---------------|------------|
| **Next.js 16 (App Router)** | Root (`app/`) | Server Component foundation, Turbopack, static site generation, and `next/dynamic` code-splitting. |
| **Tailwind CSS v4** | Global (`app/globals.css`) | Utility-first styling bound directly to CSS variable design tokens via `@theme inline`. |
| **shadcn/ui (via 21st.dev)** | `components/ui/*` | Unstyled, WAI-ARIA accessible structural primitives (`Button`, `Card`, `Accordion`, `Tabs`, `Badge`) restyled to CodeHurdle design tokens (`ink`, `paper`, `amber`, `success`, `slate`). |
| **React Bits** | `components/motion/animated-heading.tsx`<br>`components/motion/spotlight-card.tsx` | Pure CSS keyframe shimmer (`ShinyText`) for key headline phrases and cursor-tracking radial gradient (`SpotlightCard`) on hovered feature cards with zero JS overhead at idle. |
| **Aceternity UI** | `components/motion/hero-backdrop.tsx`<br>`components/sections/cta.tsx` | Atmospheric SVG beam background (`BackgroundBeams`) for the hero section and rotating conic-gradient hover border (`HoverBorderGradient`) for the primary CTA. |
| **Framer Motion** | `components/motion/reveal-on-scroll.tsx`<br>`components/motion/judge-runner.tsx`<br>`components/sections/mock-interview.tsx` | Scroll entrance orchestration (`whileInView`), data-driven skill progress bar fill animations, and the bespoke timed test-runner animation loop in `JudgeRunner`. |

---

## 💡 Key Engineering Decisions

1. **Token-Based Design System**: All color tokens (`--ink`, `--paper`, `--amber`, `--amber-dim`, `--success`, `--slate`) are defined as CSS custom properties in `app/globals.css` and mapped into Tailwind tokens. Changing `--amber` updates every button, badge, border, and focus ring across the site.
2. **Content Separated into `lib/data.ts`**: All copy, statistics, FAQs, features, and testimonials live in `lib/data.ts` and are typed in `types/index.ts`. No section component contains hardcoded marketing copy.
3. **Animation Budget Discipline**: Enforced a strict rule of **maximum 2 simultaneous animated elements** per view state. Entrance reveals are staggered, and looping animations (shimmer, test-runner ticks) run in separate visual layers to prevent eye fatigue.
4. **Reduced-Motion Handling**: Full support for `prefers-reduced-motion: reduce`. All motion wrappers check Framer Motion's `useReducedMotion()` hook and gracefully fall back to zero-duration static states.
5. **Dynamic Imports for Bundle Discipline**: Heavy background elements like `HeroBackdrop` use `next/dynamic` with `ssr: false` and a lightweight CSS radial-gradient fallback, ensuring instant initial HTML rendering and fast First Load JS.

---

## 📌 Assumptions Made

- **Category Redesign**: Inspired by the competitive programming and DSA interview prep category (LeetCode, NeetCode, AlgoExpert), but engineered as an original design showcase.
- **Placeholder Data**: All metrics (25,000+ active learners, 89.4% pass rate, 450+ problems), testimonials, and mentor details are illustrative demo placeholders.
- **Client-Side Landing Page**: Designed as a frontend showcase; no live database, authentication, or payment processor is attached.

---

## 🔮 Future Improvements

- **Real Authentication**: Integrate NextAuth.js or Clerk for onboarding and candidate dashboards.
- **Live Mentor Booking**: Add an interactive slot-scheduling calendar (Cal.com / custom queue) for AI and peer mock interviews.
- **CMS-Driven FAQs**: Fetch FAQ categories dynamically from a headless CMS (Sanity / Payload).
- **Analytics & Conversion Tracking**: Add Vercel Analytics / PostHog to track CTA funnel conversion.
- **A/B Testing**: Implement edge middleware for A/B testing hero headlines and primary CTA text.

---

## ✅ Build Verification

```bash
✓ Compiled successfully in 1.8s (Turbopack)
✓ TypeScript — 0 errors
✓ Static pages prerendered (Route / and /_not-found)
```

Verified via `npm run build` in `codehurdle-landing`.
