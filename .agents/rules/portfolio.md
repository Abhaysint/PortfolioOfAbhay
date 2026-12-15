# Portfolio Project Rules

- This project uses Next.js 14 App Router with `output: 'export'` in `next.config.mjs`.
- Any browser-only library (`react-lottie`, `three`, `three-globe`, `@react-three/fiber`) must be loaded client-side (`next/dynamic` with `{ ssr: false }` or guarded inside `useEffect`).
- After UI or data changes, verify `npm run build` and `npm run test:e2e` pass.
