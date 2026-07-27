# CodeHurdle — Walkthrough Video Recording Script

> **Recording Outline**: 3–5 minute timestamped talking points.
> Every bullet is kept under 15 words for easy glanceable scanning while recording.

---

## ⏱️ 0:00 – 0:45 | Introduction & Hero Demo

- Welcome to the CodeHurdle DSA platform landing page showcase.
- Purpose: solve decision fatigue with structured 30-day pattern-based interview paths.
- Hero background: Aceternity SVG beams add developer atmospheric depth.
- Animated headline: React Bits shimmer highlight on "Hurdle in 30 Days."
- Interactive JudgeRunner: bespoke Framer Motion test runner simulating real-time Python execution.

---

## ⏱️ 0:45 – 1:30 | Core Features & Visual Hierarchy

- Features section: 8-card responsive grid targeting core algorithmic patterns.
- Spotlight hover effect: React Bits spotlight wrapper activates on hovered card only.
- Information hierarchy: high-contrast headings guide user focus down the page.
- Section headings: shared `SectionHeading` enforces consistent eyebrow and subtitle layout.
- Design tokens: dark ink background (`#0D1117`) paired with amber accent (`#F5A623`).

---

## ⏱️ 1:30 – 2:30 | Deep Dive: Interactive Mock Interview & FAQ

- Mock Interview section: two-column layout focusing on high-pressure technical screens.
- Skill scorecard: Framer Motion sequentially animates progress bar widths on scroll.
- Left-side CTA: clean shadcn Button ensuring clarity without visual distraction.
- FAQ section: shadcn Tabs category navigation with nested Accordion Q&A panels.
- Trust surface rule: zero flourish animations used on FAQs to maintain credibility.

---

## ⏱️ 2:30 – 3:30 | Component Architecture & Library Roles

- Folder separation: `ui/` structural primitives vs `motion/` isolated animation wrappers.
- No direct third-party imports: section components import from our local wrappers.
- `components/ui/`: shadcn primitives restyled to ink/amber design tokens.
- `components/motion/`: encapsulates React Bits, Aceternity UI, and Framer Motion logic.
- Bundle discipline: `HeroBackdrop` dynamically imported with `ssr: false` and CSS fallback.

---

## ⏱️ 3:30 – 4:15 | Trade-offs, Accessibility & Reduced Motion

- Motion budget: strictly capped at max 2 simultaneous animated elements.
- Accessibility first: ARIA attributes on progress bars, accordions, tabs, and SVGs.
- Reduced motion: `useReducedMotion()` hook disables transforms for accessibility preferences.
- Image strategy: lazy-loaded standard images avoid external domain config bottlenecks.
- Placeholder scope: copy, metrics, and testimonials are illustrative demo data.

---

## ⏱️ 4:15 – 5:00 | Future Roadmap & Wrap-up

- Next steps: integrate NextAuth.js or Clerk for real candidate authentication.
- Live scheduling: connect Cal.com widget for real-time peer mock bookings.
- Dynamic CMS: hook up Sanity or Payload CMS for dynamic FAQ updates.
- Conversion tracking: add Vercel Analytics and PostHog custom event logging.
- Thank you for watching the CodeHurdle landing page walkthrough tour!
