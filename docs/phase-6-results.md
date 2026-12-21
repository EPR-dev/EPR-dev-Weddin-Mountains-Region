# Phase 6 results

Recorded on 21 December 2026 from the Phase 6 branch, using Node 22.24.0 and npm 10.9.9.

## Commands

| Command | Result |
| --- | --- |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 23 files, 57 tests. |
| `npm run build` | Passed. Production assets included `index-BgaRRtnX.js` at 263.17 kB (80.59 kB gzip), lazy `LocationMap-ClJW3xlp.js` at 3.05 kB, `health.json`, `sitemap.xml`, `robots.txt`, static place pages, and authorised public JSON. |
| `npm run health` | Passed against `dist/`. |
| `npm run health -- --url http://127.0.0.1:4178` | Passed. Home, health document, sitemap, robots, and `/places/cedar-lookout` returned 200. |
| `npm audit --omit=dev --audit-level=high` | Passed. 0 vulnerabilities. |
| Lighthouse, local preview, default mobile form factor, simulated throttling | Performance 100, accessibility 100, LCP 0.8 s, CLS 0.037. INP was not available. |

## Browser checks

Production preview at `http://127.0.0.1:4178/`.

Desktop 1280×800 and mobile 390×844 both showed:

- Home page with fictional demonstration banner, map off, and location list
- `/health` with status ok, unlocated geography, and map off
- Cedar Lookout with coordinates not supplied
- Reports labelled as demonstration data
- Mobile Menu with the existing visitor links

`/health.json` returned status ok and no secrets.

These checks are not a security, privacy, or accessibility certification. Vite preview does not apply the production host headers.

## Screenshots

Saved under the project media store:

- `phase6-desktop-home.png`
- `phase6-desktop-health.png`
- `phase6-desktop-place.png`
- `phase6-mobile-home.png`
- `phase6-mobile-health.png`
- `phase6-mobile-menu.png`
