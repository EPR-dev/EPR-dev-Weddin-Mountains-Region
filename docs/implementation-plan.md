# Implementation plan

Legend & Layer Core is a reusable web mapping and visitor-experience framework. This plan covers all six phases. Earlier pull requests stay unmerged unless Eric asks. The current assignment implements Phases 4, 5, and 6 in order.

## How to use this plan

At the start of each later phase:

1. Explain the proposed implementation.
2. Identify dependencies and risks.
3. Confirm acceptance criteria.

At the end of each phase:

1. Run the relevant tests.
2. Review implementation quality.
3. Update documentation.
4. Record known limitations.
5. Create a working checkpoint.

Do not proceed past unresolved critical security, data-integrity, or architectural issues.

## Phase 1: Foundation

Repository architecture, TypeScript configuration, dependencies, design tokens, project configuration, data schemas, basic CI, architecture documentation, and initial tests.

### Proposed implementation

- Vite + React + strict TypeScript, justified in `docs/adr/0001-foundation-stack.md`.
- JSON project configuration validated with Zod during development and production builds.
- Schemas for locations, trails, events, passport, and configuration.
- Four fictional example configurations.
- Design tokens as CSS variables, overridable per project.
- A foundation shell that proves configuration loading, token application, and validation failure. No map, directory, passport, or trail UI yet.
- GitHub Actions for typecheck, lint, unit tests, configuration validation, and production build.

### Dependencies and risks

See `docs/dependencies.md` and `docs/risks-and-licensing.md`.

### Acceptance criteria

1. Brief directory structure exists, with framework, configuration, content, geographic data, branding, and integrations kept separate.
2. Strict TypeScript is enabled and typecheck fails on errors.
3. A single primary configuration file is validated at development and build time.
4. Invalid configuration produces human-readable errors naming the file, path, and problem, and fails the build.
5. Every feature flag named in the brief is present.
6. Four example configurations exist and mark demonstration content as fictional or illustrative.
7. No invented coordinates or route geometries appear in examples.
8. Schemas for locations, trails, events, passport, and configuration have unit tests, including invalid cases.
9. Design tokens use CSS variables and can be overridden from configuration.
10. CI runs typecheck, lint, unit tests, configuration validation, and production build.
11. Architecture documentation and an ADR are committed.
12. `AGENTS.md` includes the section 23 development rules.
13. Known limitations are recorded. No formal certification is claimed.
14. The public repository contains no credentials or private client data.

## Phase 2: Core visitor experience

Interactive map, location directory, location detail pages, search and filtering, deep links, responsive navigation, and geographic data import.

Depends on Phase 1 schemas and validation. Map work must keep a list-based alternative and visible attribution. Import scripts must reject invalid geography rather than inventing it.

See `docs/phase-2-note.md` for the Phase 2 proposal, dependencies, risks, and acceptance criteria.

## Phase 3: Visitor engagement

Trails, digital passports, QR codes, events, and favourites.

Depends on Phase 2 locations and deep links. Passport progress stays local by default. Trail geometry must be curated; straight lines between stops are not navigable routes.

See `docs/phase-3-note.md` for the Phase 3 proposal, dependencies, risks, and acceptance criteria.

## Phase 4: Offline and accessibility

Progressive Web App support, service workers, downloadable content, local persistence, accessibility improvements, and mobile/offline testing.

Depends on earlier content surfaces. Offline basemaps are allowed only with an explicitly permitted data source. OSM standard tiles must not be bulk-downloaded.

See `docs/phase-4-note.md` for the Phase 4 proposal, dependencies, risks, and acceptance criteria.

## Phase 5: Analytics and discoverability

Analytics event architecture, reporting demonstration, structured data, static or pre-rendered location pages, sitemap generation, and public data export.

Demonstration analytics must be labelled as demonstration data. Structured data must match the actual content.

See `docs/phase-5-note.md` for the Phase 5 proposal, dependencies, risks, and acceptance criteria.

## Phase 6: Commercial readiness

Security review, hosting configurations, monitoring, performance optimisation, project scaffolding, full documentation, and deployment and rollback tests.

Commercial readiness is not formal security, privacy, or accessibility certification.

See `docs/phase-6-note.md` for the Phase 6 proposal, dependencies, risks, and acceptance criteria.

## Current status

Phase 6 is the active phase. Do not merge any pull request unless Eric asks.
