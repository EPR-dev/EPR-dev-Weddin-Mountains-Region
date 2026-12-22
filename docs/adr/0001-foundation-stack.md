# ADR 0001: Foundation stack

- Status: accepted for Phase 1
- Date: 2026-12-21

## Context

The brief prefers React, strict TypeScript, Vite, Tailwind CSS, Leaflet, GeoJSON, Zod, Vitest, and Playwright. Phase 1 needs a documented, compatible subset of that stack.

## Decision

- Use Vite 8, React 19.3, and Tailwind CSS 4 as the application stack.
- Use TypeScript 6.0.3 with strict checking.
- Use Zod 4 for runtime validation.
- Use Vitest for unit tests.
- Defer Leaflet, React Leaflet, MapLibre, and Playwright to later phases.

## Reasons

- Official Vite and Tailwind documentation currently describe this pairing.
- Zod 4 requires TypeScript strict mode, which the brief also requires.
- typescript-eslint 8.76.0 supports TypeScript only below 6.1, so TypeScript 7 cannot be the lint compiler.
- ESLint 10 is the current supported line. ESLint 9 reached end of life on 6 August 2026.
- Leaflet 1.9.4 is the stable mapping engine; Leaflet 2 is still beta. The map itself is Phase 2, so Leaflet is not installed yet.
- Playwright is the named end-to-end tool, but Phase 1 CI is limited to typecheck, lint, unit tests, validation, and build.

## Consequences

- A later ADR is required before adopting TypeScript 7, Leaflet 2, jsx-a11y on ESLint 10, or a production tile provider.
- Contributors must not "upgrade to latest" TypeScript without checking typescript-eslint support.
