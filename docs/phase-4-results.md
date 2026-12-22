# Phase 4 results

Recorded on 21 December 2026 from the Phase 4 branch, using Node 22.24.0 and npm 10.9.9.

## Commands

| Command | Result |
| --- | --- |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 18 files, 51 tests. |
| `npm run build` | Passed. Production assets included `index-CLPQsA_g.js` at 259.50 kB (79.76 kB gzip), `manifest.webmanifest`, `sw.js`, and `offline/project-data.json`. |

## Browser checks

Production preview at `http://127.0.0.1:4176/`.

Desktop 1280×800 and mobile 390×844 both showed:

- Accessibility filters that hide places with unknown wheelchair access
- Fictional path-surface and seating notes on Ranges Bakehouse
- Offline download, size, last update, and remove
- Offline reloads of `/offline`, `/`, and `/places/cedar-lookout` after a download
- Passport and favourites still available

The first offline reload failed because hashed assets were missing from the cache, then because cache matching honoured `Vary: Origin`. Both issues were fixed and retested. Physical iOS Safari and Android Chrome testing was not performed. These checks are not an accessibility certification.

## Screenshots

Saved under the project media store:

- `phase4-desktop-offline.png`
- `phase4-desktop-offline-downloaded.png`
- `phase4-desktop-offline-reload.png`
- `phase4-desktop-access-filter.png`
- `phase4-mobile-offline.png`
- `phase4-mobile-offline-reload.png`
- `phase4-mobile-menu.png`
