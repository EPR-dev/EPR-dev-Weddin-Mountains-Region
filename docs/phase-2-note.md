# Phase 2 note

Phase 2 implements the core visitor experience only. Phases 3 to 6 stay out of scope.

Eric approved the Phase 1 decisions. This phase keeps them:

- The package stays `UNLICENSED`.
- Design tokens stay as they are.
- TypeScript stays on 6.0.3 and ESLint stays on 10.17.0.
- The four example configurations stay unlocated, with interactive maps disabled.
- OpenStreetMap standard tiles stay development-only.

## Proposed implementation

- Add Leaflet 1.9.4 and Leaflet.markercluster 2 behind a small basemap adapter.
- Use Leaflet directly. `react-leaflet` 5.0.0 is published under Hippocratic-2.1, which is not used in this repository.
- Render a map only when geography is verified, the interactive-map flag is on, and a tile provider is configured.
- Keep an accessible location list as the primary non-map path. Search, category filters, and multi-select filters work without the map.
- Add location detail pages at stable URLs such as `/places/cedar-lookout`.
- Add responsive navigation from project configuration.
- Load validated location data into the app at build time.
- Add CSV, GeoJSON, JSON, and GPX import scripts, a CSV template, and a data-quality report.
- Reject invalid coordinates, duplicate IDs, missing required fields, and invented geometry. Do not synthesise coordinates or route lines.

Because the approved examples have no coordinates, the default demonstration shows the list, search, filters, detail pages, and deep links. The map module is implemented, and it stays hidden until a project supplies verified geography.

## Dependencies

Checked on 21 December 2026:

| Package | Version | Notes |
| --- | --- | --- |
| `leaflet` | 1.9.4 | Stable 1.x engine. Leaflet 2 is still beta. BSD-2-Clause. |
| `@types/leaflet` | 1.9.23 | Types for Leaflet 1.9. |
| `leaflet.markercluster` | 2.0.0 | Official plugin. Supports Leaflet 1.9 and ships its own types. MIT. |
| `react-leaflet` | 5.0.0 | Checked and not installed. Licence is Hippocratic-2.1. |

No router package is added. Deep links use the History API and stable `/places/:id` paths.

## Risks

- A live basemap cannot be shown for the approved unlocated examples without inventing coordinates.
- OpenStreetMap tiles need visible attribution and must not be used as a production default.
- Leaflet needs the DOM, so map rendering is verified in the browser rather than in jsdom.
- Deep links need a static host fallback later. Phase 2 uses Vite's SPA fallback for local preview.

## Acceptance criteria

1. A visitor can find and open place information without using the map.
2. Search and category filters update the list.
3. Location detail pages use stable IDs and work as deep links.
4. The map renders only for verified geography, keeps required attribution visible, and stays unavailable for unlocated projects.
5. Import scripts reject invalid coordinates, duplicate IDs, and missing required fields.
6. Straight-line geometries are never presented as routes.
7. Demonstration content stays fictional or illustrative.
8. Typecheck, lint, unit tests, and a production build pass.
9. The visitor experience is checked in a browser on desktop and a mobile viewport.
10. Phases 3 to 6 are not started.
