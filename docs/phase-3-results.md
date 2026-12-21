# Phase 3 results

Recorded on 21 December 2026 from the Phase 3 branch, using Node 22.24.0 and npm 10.9.9.

## Commands

| Command | Result |
| --- | --- |
| `npm run validate` | Passed. Default tourism example and all four example configurations validated. |
| `npm run quality` | Passed. Wrote a report for the default example. Geography stayed `unlocated`. |
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed. 16 files, 48 tests. jsdom logged that `window.scrollTo` is not implemented; tests still passed. |
| `npm run build` | Passed. Production assets included `index-B60oRahk.js` at 253.75 kB (78.17 kB gzip). |
| `npm run qr -- --output /tmp/ll-qr-output` | Passed. Wrote 7 QR codes as PNG and SVG. The stamp target was `https://example.invalid/cedar-ranges-discovery/passport/stamps/cedar-lookout`, with no secrets. |

## Browser checks

Production preview of the default tourism example at `http://127.0.0.1:4173/`.

Desktop 1280×800 and mobile 390×844 both showed:

- Fictional demonstration banner
- Trail stop list for Cedar Ranges Drive, with no drawn route and no turn-by-turn navigation
- Event times in Australia/Sydney, including a cancelled fictional event
- Local passport stamp collection, with the statement that a QR code does not prove attendance
- Favourites saved on the device
- Mobile Menu with Trails, Events, Passport, and Favourites

The fictional festival example was previewed separately at `http://127.0.0.1:4175/`. Its passport campaign, dated 14–15 March 2026, showed as closed on 21 December 2026, and the stamp could not be collected. Opening tasting times were shown as 14 March 2026, 10:00 am and 12:00 pm in Australia/Sydney.

These checks are not an accessibility, security, or privacy certification. Physical-device testing was not performed.

## Screenshots

Saved under the project media store:

- `phase3-desktop-trail.png`
- `phase3-desktop-event.png`
- `phase3-desktop-passport-stamp.png`
- `phase3-desktop-favourites.png`
- `phase3-desktop-festival-passport.png`
- `phase3-desktop-festival-event.png`
- `phase3-mobile-trail.png`
- `phase3-mobile-menu.png`
- `phase3-mobile-passport.png`
- `phase3-mobile-favourites.png`
- `phase3-mobile-festival-passport.png`
