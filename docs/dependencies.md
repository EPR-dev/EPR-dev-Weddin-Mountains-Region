# Dependencies

Versions below were chosen on 21 December 2026 after checking official documentation and npm package metadata. Re-check compatibility before a later phase upgrades any package.

## Runtime and toolchain checked

| Source | Finding |
| --- | --- |
| [Vite getting started](https://vite.dev/guide/) | Current docs describe Vite 8. Node.js 20.19+ or 22.12+. |
| [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) | Vite 8 uses Rolldown. `@vitejs/plugin-react` v6 is the companion plugin and requires Vite 8. |
| [React versions](https://react.dev/versions) | Latest documented React line is 19.3. npm `react` and `react-dom` were 19.3.1. |
| [Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite) | Install `tailwindcss` and `@tailwindcss/vite`, then import `tailwindcss` from CSS. |
| [Zod](https://zod.dev/) | Zod 4 is stable. TypeScript `strict` is required. Zod is tested against TypeScript 5.5+. |
| [Zod error formatting](https://zod.dev/error-formatting) | `z.prettifyError()` returns human-readable validation errors. |
| [Vitest](https://vitest.dev/guide/) | Vitest requires Vite >= 6.4.0 and Node >= 22.12.0. npm `vitest` was 5.1.2 and accepts Vite 8. |
| [TypeScript 7 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) | TypeScript 7 is current, but tools that need the TypeScript 6 API should stay on 6.0 or use the documented side-by-side alias. |
| [typescript-eslint issue 12518](https://github.com/typescript-eslint/typescript-eslint/issues/12518) | typescript-eslint does not support TypeScript 7 as the `typescript` package. Peer range on 8.76.0 is `>=4.8.4 <6.1.0`. |
| [ESLint getting started](https://eslint.org/docs/latest/use/getting-started) | ESLint 10 is current. Node `^20.19.0`, `^22.13.0`, or `>=24`. |
| [ESLint version support](https://eslint.org/version-support/) | ESLint 10.x is Current. ESLint 9.x reached end of life on 6 August 2026. |
| [typescript-eslint dependency versions](https://typescript-eslint.io/users/dependency-versions/) | ESLint `^8.57.0 \|\| ^9.0.0 \|\| ^10.0.0`. |
| [Leaflet download](https://leafletjs.com/download.html) | Leaflet 1.9.4 is the last 1.x release. Leaflet 2.0.0-beta.6 is beta. `react-leaflet` 5.0.0 peers on Leaflet `^1.9.0` and React 19. |
| [Playwright](https://playwright.dev/docs/intro) | End-to-end testing is planned for later phases. Not installed in Phase 1. |
| npm registry, 21 December 2026 | Exact versions recorded in the tables below. |

## Phase 1 packages

### Application

| Package | Version | Why this version |
| --- | --- | --- |
| `react` | 19.3.1 | Current React 19.3 release on npm, matching react.dev's latest line. |
| `react-dom` | 19.3.1 | Same release as `react`. |
| `zod` | 4.6.7 | Current Zod 4 release. Used for runtime schema validation. |

### Build and language

| Package | Version | Why this version |
| --- | --- | --- |
| `vite` | 8.4.4 | Current Vite. Required by `@vitejs/plugin-react` 6.3.1 (`vite: ^8.0.0`). |
| `@vitejs/plugin-react` | 6.3.1 | Official Vite 8 React plugin. |
| `typescript` | 6.0.3 | Latest 6.0 release. Held below 6.1 because typescript-eslint 8.76.0 peers on `typescript <6.1.0`. TypeScript 7.1.2 is current on npm but is not compatible with the lint stack. |
| `tailwindcss` | 4.3.5 | Current Tailwind CSS. |
| `@tailwindcss/vite` | 4.3.5 | Official Vite plugin, same version as `tailwindcss`. |
| `@types/react` | 19.3.4 | Current React 19 types. |
| `@types/react-dom` | 19.3.0 | Current React DOM 19 types. |
| `@types/node` | 22.20.8 | Matches the Node 22 CI and local runtime. Vitest accepts `@types/node ^22`. |

### Quality

| Package | Version | Why this version |
| --- | --- | --- |
| `vitest` | 5.1.2 | Current Vitest. Compatible with Vite 8 and Node 22.12+. |
| `jsdom` | 31.3.0 | DOM environment for React unit tests. |
| `@testing-library/react` | 16.3.3 | Supports React 19. |
| `@testing-library/dom` | 10.4.2 | Required peer of Testing Library React 16. |
| `@testing-library/jest-dom` | 8.0.0 | DOM matchers. |
| `@testing-library/user-event` | 14.6.15 | User interaction helpers for later UI tests. |
| `eslint` | 10.17.0 | Current ESLint. ESLint 9 is end of life. |
| `@eslint/js` | 10.0.1 | Current recommended JS config package for ESLint 10. |
| `typescript-eslint` | 8.76.0 | Current typescript-eslint. Supports ESLint 10 and TypeScript 6.0. |
| `eslint-plugin-react-hooks` | 7.1.1 | Official hooks linting. Declares ESLint 10 support. |
| `eslint-plugin-react-refresh` | 0.5.8 | Vite React refresh linting. Declares ESLint 10 support. |
| `globals` | 17.15.0 | Browser and Node globals for ESLint flat config. |

## Documented for later phases, not installed in Phase 1

| Package | Version checked | Intended phase | Notes |
| --- | --- | --- | --- |
| `leaflet` | 1.9.4 | Phase 2, installed | Stable mapping engine named in the brief. Types ship separately as `@types/leaflet` 1.9.23 until Leaflet 2. |
| `leaflet.markercluster` | 2.0.0 | Phase 2, installed | Official clustering plugin. Supports Leaflet 1.9 and ships its own types. |
| `qrcode` | 1.5.4 | Phase 3, installed | MIT. CLI writes PNG and SVG QR codes with configurable colours. |
| `@types/qrcode` | 1.5.6 | Phase 3, installed | Types for the QR CLI. |
| `react-leaflet` | 5.0.0 | Not installed | Peers: React 19 and Leaflet `^1.9.0`. npm licence is Hippocratic-2.1, so Phase 2 uses Leaflet directly. |
| `leaflet@beta` | 2.0.0-beta.6 | Not planned yet | Official download page still labels 2.0 as beta. Do not adopt for production without a later ADR. |
| `maplibre-gl` | 6.23.0 | Future extension | Brief names MapLibre as a future compatibility target, not the initial engine. |
| `@playwright/test` | 1.66.1 | Phase 2+ | Brief names Playwright for end-to-end tests. Phase 1 CI stays on unit tests and a production build. |
| `eslint-plugin-jsx-a11y` | 6.10.2 | After official ESLint 10 support | Declared peer range still stops at ESLint 9. Not installed in Phase 1. Revisit when the plugin publishes ESLint 10 support. |

## Compatibility decisions

1. **TypeScript 6.0.3, not 7.1.2.** Typecheck and lint must use one compiler API. typescript-eslint 8.76.0 cannot lint a project whose `typescript` package is 7.x. A side-by-side TypeScript 7 alias is possible, but it adds moving parts a solo maintainer does not need in Phase 1.
2. **ESLint 10.17.0.** ESLint 9 is end of life. jsx-a11y is deferred until it declares ESLint 10 support. Accessibility still relies on semantic HTML, tokens, and later manual checks.
3. **Leaflet is a Phase 2 dependency.** Phase 1 left it uninstalled. Phase 2 installs Leaflet 1.9.4 and Leaflet.markercluster 2.0.0, and does not install `react-leaflet`.
4. **Playwright is not a Phase 1 dependency.** Basic CI is typecheck, lint, unit tests, validation, and build.
5. **No CSS-in-JS library.** Tailwind CSS 4 and CSS variables cover tokens and layout.
6. **No state library.** React state is enough for the Phase 1 shell.

## Node.js

- Local environment observed: Node 22.24.0, npm 10.9.9.
- CI: Node 22.
- `package.json` engines: `node >=22.13.0` to satisfy ESLint 9 and Vitest.

## Licence notes for direct dependencies

These are package licences as published on npm at selection time, not legal advice:

- React, Vite, Tailwind CSS, Zod, Vitest, ESLint, Testing Library: MIT
- TypeScript: Apache-2.0
- Leaflet 1.9.4: BSD-2-Clause
- qrcode 1.5.4: MIT
- OpenStreetMap data, when used later: ODbL, with attribution required

Map tile terms are covered in `docs/risks-and-licensing.md`.
