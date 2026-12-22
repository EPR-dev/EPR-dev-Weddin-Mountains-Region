# Phase 1 definition of done

Phase 1 is done when all of the following are true. This is a foundation checkpoint, not commercial readiness and not a formal certification.

## Required outcomes

- [x] The repository structure in the brief exists and separates framework logic, configuration, content, geographic data, branding, and integrations.
- [x] TypeScript is configured with `strict` and additional safety flags. `npm run typecheck` passes on the committed code.
- [x] Vite, React, and Tailwind CSS build a static production bundle.
- [x] Design tokens exist as CSS variables and can be overridden from project configuration.
- [x] A primary project configuration file is validated during development and production builds.
- [x] Invalid configuration fails the build with human-readable errors that include the file, field path, and problem.
- [x] Feature flags cover every flag named in the brief.
- [x] Four example configurations exist for a heritage walking trail, a regional food festival, a regional tourism destination, and a conservation interpretation project.
- [x] Demonstration content is marked fictional or illustrative.
- [x] Example data does not invent coordinates or route geometries.
- [x] Zod schemas exist for configuration, locations, trails, events, and passport documents.
- [x] Unit tests cover valid examples and representative invalid inputs.
- [x] CI runs typecheck, lint, unit tests, configuration validation, and a production build.
- [x] Architecture documentation, dependency notes, risks, an ADR, AGENTS.md, known limitations, and this definition of done are committed.
- [x] Actual typecheck, lint, test, and build results are recorded. Results are not fabricated.
- [x] The public repository contains no credentials, secrets, or private client data.
- [x] Phases 2 through 6 have not been started.

## Explicitly not required for Phase 1

- Interactive map rendering
- Location directory or detail pages
- Trails, passports, QR codes, events, or favourites
- Service workers or offline downloads
- Analytics or structured data
- Playwright end-to-end tests
- Hosting-provider deployment configs
- Project scaffolding CLI
- Formal accessibility, security, or privacy certification

## Review gate

Phase 1 can be merged only after Eric has reviewed the pull request. Phase 2 starts only after that review, or after recorded follow-up decisions.
