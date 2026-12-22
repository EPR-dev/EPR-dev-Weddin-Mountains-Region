# Repository architecture

Legend & Layer Core separates framework logic, project configuration, client content, geographic data, visual branding, and external integrations. A client deployment should change configuration, content, data, and branding without rewriting core modules.

## Layers

1. **Shared framework logic** — `src/core`, `src/modules`, `src/hooks`, `src/services`, `src/utils`, `src/types`.
2. **Project configuration** — `src/config` schemas and loaders; the active file is selected by `LL_PROJECT_CONFIG`.
3. **Client-specific content** — `examples/<project>/content` and, later, a deployment's own content files.
4. **Geographic data** — `public/data` and `examples/<project>/data`. Coordinates and geometries come from supplied datasets only.
5. **Visual branding** — design tokens in `src/styles`, overridden by configuration colour, type, and radius values.
6. **External integrations** — isolated behind `src/services` and module adapters. Map providers, analytics, and booking links stay configurable.

## Directory map

```
src/core                 Application bootstrap, routing helpers, validation errors
src/components           Shared presentational components, including the visitor shell
src/modules/map          Leaflet map adapter, Google regional embed, clustering, and basemap resolution
src/modules/places       Location directory, search, filters, and detail pages
src/modules/trails       Walking and driving trails, stop lists, local progress
src/modules/passport     Digital passport, local stamps, export and import
src/modules/events       Events, day filters, and time-zone formatting
src/modules/qr           Stable QR paths and the PNG/SVG generation CLI
src/modules/favourites   Device-local saved places
src/modules/offline      PWA manifest, service worker, and content downloads
src/modules/analytics    Privacy-conscious analytics (Phase 5)
src/modules/storytelling Interpretive stories (later)
src/modules/accessibility Access labels and unknown-safe filters
src/modules/discoverability Structured data and sitemaps (Phase 5)
src/config               Configuration schema, loader, feature flags
src/hooks                Shared React hooks
src/services             External integration adapters
src/utils                Pure helpers
src/types                Shared TypeScript types inferred from schemas
src/styles               Design tokens and global CSS
public/data              Active deployment geographic data
public/images            Active deployment images
public/icons             Active deployment icons
public/offline           Offline artefacts (Phase 4)
scripts                  Validation, location import, and data-quality tools
templates                CSV template for location import
tests                    Unit tests
docs                     Architecture, configuration, schemas, risks
examples                 Four fictional project configurations
```

## Runtime flow in Phase 6

1. `scripts/validate-project.ts` loads the active configuration and related example datasets.
2. Zod schemas validate configuration, locations, trails, events, and passport documents.
3. Validation errors are formatted for humans and cause `dev`, `build`, and CI to fail.
4. Vite injects the validated configuration, locations, trails, events, and passport collections into the React app.
5. The visitor shell applies design tokens, renders configuration navigation, and shows the location list.
6. Search and category filters update the list. Stable `/places/:id` URLs open detail pages.
7. The map module renders only when geography is verified, the interactive-map flag is on, and a tile provider with attribution is configured.
8. Import scripts convert CSV, JSON, GeoJSON, or GPX into validated location collections. They never invent coordinates.
9. Trail pages list stops. They do not draw route lines or provide turn-by-turn navigation.
10. Passport progress, favourites, and trail-stop markers stay in `localStorage`, keyed by the project website URL.
11. Event times are formatted in the configured IANA time zone.
12. `npm run qr` writes PNG and SVG files for stable, human-readable URLs with no secrets.
13. The production build emits a manifest, service worker, and project snapshot.
14. The service worker caches the application shell and never caches map tiles.
15. Visitor passport, favourite, and trail-progress data stay in `localStorage`.
16. Local analytics events omit names, emails, precise location, and fingerprints.
17. The production build writes sitemap, static place pages, authorised public JSON, and `health.json`.
18. The map module is lazy-loaded and stays off without verified geography.
19. Hosting configs add SPA fallback and security headers.

## Configuration selection

- Default: `examples/regional-tourism-destination/project.config.json`
- Override: `LL_PROJECT_CONFIG=examples/heritage-walking-trail/project.config.json`

Each example keeps its own content and data beside the configuration file so client isolation is visible from the start.

## Data rules

- Stable string identifiers are required so later favourites, stamps, and deep links do not break.
- Coordinates use WGS84 longitude/latitude when present.
- Geometry may be omitted only when `geometryStatus` is `unlocated`.
- The framework never synthesises coordinates or route lines.
- Demonstration records set `contentStatus` to `fictional` or `illustrative`.
- Verified locations must fall inside a verified project bounding box.

## Branding

Default tokens are Legend & Layer Core defaults for the framework shell. They are original to this repository. Client deployments override tokens through configuration, including the brand-guide fields in `docs/branding.md`. Core business logic must not depend on a specific palette, typeface, or logo. Each project keeps its own logo and font files.

## Hosting posture

The application is a static Vite build. Phase 6 adds Vercel and Netlify configs, security headers, a health check, and a scaffolding CLI. No serverless function is required for the current visitor features.

## What Phase 6 deliberately leaves empty

Storytelling pages remain unimplemented. Playwright end-to-end tests are not installed. No live host deployment is performed from this repository.
