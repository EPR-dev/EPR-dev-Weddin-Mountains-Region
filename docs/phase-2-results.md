# Phase 2 results

Recorded on 21 December 2026 from the Phase 2 branch, using Node 22.24.0 and npm 10.9.9.

## Commands

| Command | Result |
| --- | --- |
| `npm run validate` | Passed. Default tourism example and all four example configurations validated. |
| `npm run quality` | Passed. Wrote a report for the default example: 2 locations, geography `unlocated`, 0 issues. |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 13 files, 36 tests. jsdom logged that `window.scrollTo` is not implemented; tests still passed. |
| `npm run build` | Passed. Production assets included `index-xfvmZhDz.js` at 236.28 kB (74.06 kB gzip). |

## Import checks

- An unlocated CSV row imported without coordinates and stayed `geometryStatus: "unlocated"`.
- A CSV row with only longitude failed with: `Location "cedar-lookout" has an incomplete coordinate pair. Supply both longitude and latitude, or neither.`

## Browser checks

Production preview at `http://127.0.0.1:4173/`.

Desktop 1280×800 and mobile 390×844 both showed:

- Fictional demonstration banner
- Location list as the non-map path
- Search and category filtering
- Stable detail pages and `/places/cedar-lookout` deep link
- Map-off message, with no live map canvas
- Trails opening an unavailable-section message rather than a route

Mobile navigation used a Menu button. After the scroll fix, opening a place from a scrolled list reset the page to the top on both viewports.

These checks are not an accessibility, security, or privacy certification. Physical-device testing was not performed.

## Screenshots

Saved under the project media store:

- `phase2-desktop-home.png`
- `phase2-desktop-search.png`
- `phase2-desktop-detail.png`
- `phase2-desktop-deeplink.png`
- `phase2-mobile-home.png`
- `phase2-mobile-menu.png`
- `phase2-mobile-detail.png`
