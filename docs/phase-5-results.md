# Phase 5 results

Recorded on 21 December 2026 from the Phase 5 branch, using Node 22.24.0 and npm 10.9.9.

## Commands

| Command | Result |
| --- | --- |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 20 files, 54 tests. |
| `npm run build` | Passed. Production assets included `index-B8vkYBIh.js` at 263.75 kB (80.89 kB gzip), `sitemap.xml`, `robots.txt`, static place pages, and authorised public JSON. |

## Browser checks

Production preview at `http://127.0.0.1:4177/`.

Desktop 1280×800 and mobile 390×844 both showed:

- Cedar Lookout interactive page
- Reports page labelled as demonstration data
- Static Cedar Lookout HTML with no coordinates
- Sitemap and authorised public location JSON without coordinates
- Mobile Menu link to Reports

These checks are not a privacy certification.

## Screenshots

Saved under the project media store:

- `phase5-desktop-reports.png`
- `phase5-desktop-static-place.png`
- `phase5-mobile-reports.png`
- `phase5-mobile-menu.png`
