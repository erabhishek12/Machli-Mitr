# मछली मित्र — Interactive Pond Lab

A Hindi-first, browser-based educational fish-farming and water-quality simulator. The principal view is a live WebGL pond diorama (React Three Fiber / Three.js), backed by one centralized Zustand model. No API key, account, or backend is required.

> **Scope note:** this repository provides a working educational simulator and exhibition-ready prototype, not a calibrated aquaculture prediction product, deployed hardware control panel, or commercial validation. Sensor readings and fish-health responses are simulated. Do not use the controls as real pond-treatment instructions.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL Vite prints. Production build and static preview:

```bash
npm run build
npm run preview
```

The `dist/` folder is compatible with static hosting such as Netlify, Vercel, or any static web server. Configure SPA fallback to `index.html` if the host needs it. PWA service-worker caching is generated during the build. For an installed/offline visit, load the app online once so the app shell and generated bundles can be cached.

## Included interactions

- Procedural, real-time WebGL miniature village, pond, fish, farmer, model testing unit, sample tank, aerator, water shader, weather effects, rain, and camera orbit/presets.
- Animated Rohu, Catla, and Mrigal-like fish forms with selectable IDs and modelled activity/stress/depth responses.
- Shared water controls (pH, temperature, dissolved oxygen, turbidity, total ammonia, water level, algae, pollution, feed, sunlight, aeration, population), visual presets, gradual model changes and time controls.
- Intervention buttons for aeration, water replacement, feeding, waste removal, shade, pollution demonstration, and an educational pH-centering action.
- Test / record / reset controls; readings, warning indicator, local record book, and CSV export.
- Experiment prompts, a clearly-labelled traditional-vs-smart scenario comparison, a small entrepreneurship calculator, science notes and citations, and a guided presentation with previous/next/play/pause.
- Local scenario save/load and reset; PWA app-shell caching.

## Scientific model

See [SIMULATION_ASSUMPTIONS.md](./SIMULATION_ASSUMPTIONS.md) for equations, default values, warning logic, limitations, and references. Several values (particularly ammonia and turbidity controls) are illustrative. Species sensitivities are intentionally simplified and must not be treated as species-specific production thresholds.

## Project structure

- `src/simulation/model.ts` — deterministic, bounded educational water/fish calculations.
- `src/simulation/store.ts` — centralized state, time stepping, records and local scenarios.
- `src/scene/World.tsx` — procedural WebGL environment and 3D interactions.
- `src/App.tsx` — dashboard, controls, experiments, records, kit and business/science modules.
- `src/style.css` — responsive desktop/mobile interface.
- `public/fonts/` — locally served Devanagari fonts, so the interface does not rely on remote font services.
- `vite.config.ts` — Vite build and generated PWA service worker.

## Quality checks

```bash
npm test
npm run build
```

The unit tests cover key water/fish model relationships. They do not replace browser/device acceptance testing or fish-farm validation. Actual deployment performance depends on the user's hardware and browser.
