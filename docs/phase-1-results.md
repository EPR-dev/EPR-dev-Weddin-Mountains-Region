# Phase 1 verification results

Recorded on 21 December 2026. These are actual command results from the Phase 1 implementation environment (Node 22.24.0, npm 10.9.9). They are not fabricated.

## Commands

| Command | Result |
| --- | --- |
| `npm run validate` | Passed. Active configuration and all four examples validated. |
| `npm run typecheck` | Passed after adding Node types to the app tsconfig and narrowing the Node tsconfig. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 8 files, 21 tests. |
| `npm run build` | Passed. Production output after the heading, skip-link, and favicon fixes: `dist/index.html` 0.47 kB, CSS 6.45 kB, JS 224.69 kB (70.44 kB gzip). |

## Invalid configuration check

A temporary copy of the heritage walking trail configuration was edited to set `features.interactiveMap` to `true` while geography remained unlocated. `npm run validate` exited with status 1 and printed:

```
Configuration error in /tmp/ll-invalid-config/project.config.json
✖ Interactive map cannot be enabled while geography is unlocated. Supply verified coordinates first.
  → at features.interactiveMap
✖ Interactive map requires a map provider.
  → at map.providerId
```

## Browser check

The production preview at `http://127.0.0.1:4173/` was opened in a browser. The default Cedar Ranges Discovery shell showed the fictional banner, unlocated geography, and the interactive map flag as disabled. After a first pass, headings were restyled because Tailwind's reset had flattened them, the skip link now moves focus to `main`, and a favicon was added. A second pass confirmed those fixes on desktop and a 390px viewport, with no console errors.

## Not run in Phase 1

- Playwright end-to-end tests
- Lighthouse or Core Web Vitals measurements
- Physical device testing
- Formal accessibility, security, or privacy certification
