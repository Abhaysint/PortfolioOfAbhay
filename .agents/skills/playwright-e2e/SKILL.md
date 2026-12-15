---
name: playwright-e2e
description: >-
  Use this skill when writing, running, or debugging Playwright end-to-end
  tests, visual checks, or responsive layout verifications for this Next.js
  portfolio.
---

# Playwright E2E & Visual Verification Skill

## Commands

- Run all E2E tests: `npm run test:e2e`
- Run a single spec: `npx playwright test tests/portfolio.spec.ts`
- Open HTML report: `npx playwright show-report`

## Best Practices for This Repo

1. **Static Export Testing**:
   - `playwright.config.ts` serves the built `out/` directory (or starts `npm run dev`
     if configured) on `http://127.0.0.1:3000`.
   - Always run `npm run build` before testing production output.
2. **Core Assertions**:
   - Attach `page.on("pageerror", ...)` and `page.on("console", ...)` listeners
     to catch hydration mismatches or runtime exceptions.
   - Assert key sections (`#about`, `#projects`, `#experience`, `#contact`) are
     visible and clickable links resolve properly.
   - Test both desktop (`1280x800`) and mobile (`390x844`) viewports and verify
     no unintended horizontal overflow (`scrollWidth <= clientWidth`).
