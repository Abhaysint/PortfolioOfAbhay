---
name: web-portfolio-design
description: >-
  Use this skill when designing, refactoring, or auditing the portfolio's UI/UX,
  layout, typography, color system, animations, or responsive behavior in
  Next.js, Tailwind CSS, and Framer Motion.
---

# Web & Portfolio Design Skill

Use this skill to craft high-impact, cohesive, and accessible portfolio pages
built with Next.js, Tailwind CSS, Framer Motion, and Radix UI.

## Design Principles

1. **Clear Visual Hierarchy**:
   - Hero section must communicate identity, specialization, and primary CTA
     above the fold on both desktop (`1440x900`) and mobile (`390x844`).
   - Keep section headings consistent (`heading` utility class) and use
     accent colors (`text-purple`, `#CBACF9`) sparingly for emphasis.
2. **Dark-First Contrast & Surface Depth**:
   - Maintain WCAG AA contrast on dark backgrounds (`bg-black-100`,
     `rgb(4,7,29)` to `rgb(12,14,35)` gradients).
   - Use subtle borders (`border-white/[0.1]`) and radial/spotlight masks to
     separate cards without visual clutter.
3. **Motion with Purpose**:
   - Prefer GPU-composited properties (`transform`, `opacity`) in Framer Motion.
   - Respect `prefers-reduced-motion` and avoid layout-thrashing animations on
     scroll.
4. **Static Export (`output: 'export'`) Compatibility**:
   - Never use `next/image` with unconfigured optimization loaders unless
     `images: { unoptimized: true }` is set; keep standard `<img>` or verify
     `npm run build` succeeds.
   - Dynamically import browser-only animation libraries (`react-lottie`,
     `three-globe`, `@react-three/fiber`) with `{ ssr: false }`.

## Verification Checklist

- Run `npm run build` to confirm static export succeeds with zero SSR errors.
- Run Playwright E2E tests (`npm run test:e2e`) across desktop and mobile
  viewports to verify layout, zero horizontal overflow, and zero console errors.
