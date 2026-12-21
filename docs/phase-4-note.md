# Phase 4 note

Phase 4 implements offline support and accessibility improvements only. Phases 5 and 6 stay out of scope until this phase is implemented.

Eric asked to finish the remaining phases. Pull requests 1, 2, and 3 stay unmerged unless he asks. Earlier rules stay in force:

- Never invent coordinates or route geometries.
- Keep maps off without verified geography.
- Demonstration content stays fictional.
- Passport progress and favourites stay on the device.
- OpenStreetMap standard tiles stay development-only and must not be cached for offline use.

## Proposed implementation

- Add a Progressive Web App manifest generated from the active project configuration.
- Register a service worker that caches the application shell. Version the cache and remove older shell caches on update.
- Keep visitor data in `localStorage`. Do not put passport, favourite, or trail-progress records in the application cache.
- Add an `/offline` download page when `offlineDownloads` is enabled. Show online status, download progress, estimated size, last update, storage limits, failures, and a remove action.
- Download project content such as the shell and a project snapshot. Do not download map tiles unless the provider terms explicitly allow offline tiles. The approved examples keep `allowBasemapDownload` false.
- If offline mapping is unavailable, keep the trail list, passport, and favourites usable and say that map tiles are not stored.
- Add accessibility filters that treat unknown access as unknown. Show path surface, seating, gradients, and sensory notes when supplied.
- Keep keyboard access, visible focus, labels, and live status messages. Do not claim formal WCAG certification.

## Dependencies

No new runtime package is required. The service worker and manifest are first-party.

## Risks

- Caching OpenStreetMap standard tiles would breach the tile usage policy.
- Mixing visitor data into the application cache could make a cache clear look like a passport reset, or the reverse.
- A stale service worker can hide a new deployment if cache versioning is weak.
- Automated checks do not prove accessibility compliance.
- Physical iOS Safari and Android Chrome testing cannot be completed in this environment.

## Acceptance criteria

1. The production build includes a manifest and a service worker.
2. The offline page can download project content and later remove it.
3. Application cache and visitor `localStorage` data stay separate.
4. Map tiles are not cached. The UI says when offline maps are unavailable.
5. Accessibility filters do not treat unknown information as accessible.
6. Passport and favourites still work without an account.
7. Demonstration content stays fictional.
8. Typecheck, lint, unit tests, and a production build pass.
9. Desktop and mobile browser checks are recorded, including an offline check where the environment allows it.
10. Phases 5 and 6 are not started in this branch.
