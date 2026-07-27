# components/motion/

Motion and animation wrappers. Three libraries, three jobs — **do not blend them**.

## Library Responsibilities

| Library | File | Role | Scope |
|---------|------|------|-------|
| **React Bits** | `animated-heading.tsx` | ShinyText shimmer on section headings | Headings only |
| **Aceternity UI** | `hero-backdrop.tsx` | SVG beam + dot-grid atmosphere | Hero section only |
| **Framer Motion** | `reveal-on-scroll.tsx` | Scroll-triggered fade + slide | All non-hero sections |

> **Rule**: never import React Bits or Aceternity UI directly from page/section
> files. Always go through the wrappers in this folder so the upstream source
> can be swapped without touching call-sites.

## Files

### `animated-heading.tsx`
**Source**: React Bits — ShinyText (MIT, copy-paste component)
**Why**: a pure-CSS keyframe shimmer across a gradient mask — the narrowest
possible heading flourish with zero JS at runtime.

Props: `children`, `className`, `speed` (ms), `as` (h1–h4/span), `static`.

---

### `hero-backdrop.tsx`
**Source**: Aceternity UI — Background Beams (MIT, copy-paste component)
**Why**: pure SVG + CSS, `pointer-events-none`, `aria-hidden` — zero a11y
surface area and no conflict with Framer Motion scroll orchestration.

Reserved for the hero section **only**. Do not reuse in content sections.

---

### `reveal-on-scroll.tsx`
**Source**: Framer Motion — `motion.div` + `useReducedMotion` + `whileInView`
**Why**: single animation runtime for all non-hero sections; scroll
orchestration and reduced-motion compliance in one import.

Props: `children`, `delay`, `direction` (up/down/left/right/none),
`duration`, `distance`, `once`, `threshold`, `className`.

---

### `hero-backdrop.tsx` · `judge-runner.tsx` · `spotlight-card.tsx`
Other motion components specific to interactive demo sections.
