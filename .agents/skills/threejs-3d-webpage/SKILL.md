---
name: threejs-3d-webpage
description: >-
  Use this skill when building, optimizing, or debugging 3D scenes, WebGL
  canvases, shaders, or interactive 3D components using Three.js,
  @react-three/fiber, @react-three/drei, or three-globe.
---

# Amazing 3D Webpage Skill (Three.js & React Three Fiber)

Use this skill to create smooth, visually striking, production-ready 3D web
experiences without Tanking frame rates or breaking Next.js SSR.

## Architecture & SSR Rules

1. **Client-Only Boundary**:
   - Always wrap R3F `<Canvas>` and `three-globe` components with
     `next/dynamic(() => import(...), { ssr: false })` so `window` / `document`
     are never accessed during `next build` static prerendering.
   - Provide a lightweight dark gradient or skeleton fallback while the WebGL
     bundle hydrates.
2. **Camera, Lighting & Atmosphere**:
   - Clamp device pixel ratio: `<Canvas dpr={[1, 2]}>` to prevent 4K/Retina
     fill-rate bottlenecks.
   - Combine soft ambient/hemisphere fill with directional key/rim lights and
     subtle fog or bloom-like emissive accents matching `#CBACF9` / `#10132E`.
3. **Performance & Memory Hygiene**:
   - Memoize geometries, materials, and `BufferAttribute` arrays with `useMemo`;
     dispose custom geometries/textures on unmount.
   - Never allocate `new THREE.Vector3()` or `new THREE.Color()` inside
     `useFrame`—reuse module-level or `useRef` scratch objects.
   - Use `InstancedMesh` for repeated particles, stars, or data points.
4. **Graceful Degradation**:
   - Handle WebGL context loss or software-rendered headless environments
     cleanly without throwing uncaught page errors.

## Verification

- Confirm `npm run build` passes with zero `window`/`document` ReferenceErrors.
- Verify in Playwright (`npm run test:e2e`) that the `<canvas>` mounts and no
  uncaught `pageerror` events occur.
