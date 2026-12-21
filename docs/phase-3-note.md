# Phase 3 note

Phase 3 implements visitor engagement only. Phases 4 to 6 stay out of scope.

Eric approved Phase 1 and Phase 2. This phase keeps those decisions:

- The package stays `UNLICENSED`.
- Design tokens stay as they are.
- TypeScript stays on 6.0.3 and ESLint stays on 10.17.0.
- The four example configurations stay unlocated, with interactive maps disabled.
- OpenStreetMap standard tiles stay development-only.
- The accessible list alternative stays. Required map attribution stays.
- Pull requests 1 and 2 stay unmerged unless Eric asks.

## Proposed implementation

- Trail list and detail pages at `/trails` and `/trails/:id`. `/trail` remains an alias for the heritage example.
- Show ordered or unordered stops as a list. Never draw a straight line between stops, and never present such a line as a walking or driving route.
- Show supplied distance, duration, safety, and seasonal notes. Label supplied values separately from any estimated values.
- Previous and next stop links, local completed-stop markers, and external navigation only when a stop has a supplied navigation URL.
- Digital passport pages at `/passport`. Progress stays in `localStorage`. No account, email, or personal information.
- QR stamp collection at `/passport/stamps/:slug`. Manual stamps only when a campaign allows them. Location stamps stay unavailable while GPS is off or coordinates are unlocated, with a QR or other alternative where one exists.
- Passport export, import, reset with confirmation, milestones, and a clear warning that local progress can be lost.
- State that GPS and static QR codes do not prove attendance.
- Event list and detail pages at `/events` and `/events/:id`. Format times in the configured time zone, including daylight saving. Show cancelled, postponed, sold-out, and archived states. Ticketed events use external links only.
- Favourites stored on the device, keyed by stable location IDs, with a `/favourites` list.
- Stable QR landing pages and a CLI that writes PNG and SVG files from human-readable URLs with no secrets.
- Load validated trails, events, and passport data into the app at build time.

Because the approved examples have no coordinates or route geometries, trail pages show stop lists and an unlocated notice. They do not draw a route.

## Dependencies

Checked on 21 December 2026:

| Package | Version | Notes |
| --- | --- | --- |
| `qrcode` | 1.5.4 | MIT. CLI can write PNG and SVG, with configurable colours. |
| `@types/qrcode` | 1.5.6 | Types for the QR CLI. |

No routing, analytics, or payment package is added. Deep links keep using the History API.

## Risks

- Drawing stop-to-stop lines would invent a route. Trail pages must stay list-based until curated geometry is supplied.
- Passport and favourite data live only on the device and can be lost if the visitor clears browser data.
- Static QR codes and GPS are engagement tools, not attendance proof.
- Event times can be wrong if they ignore the configured time zone or daylight saving.
- Festival campaign dates in the example data may fall outside the current date. The UI must say when a campaign is closed.
- Deep links still need a static host fallback later.

## Acceptance criteria

1. A visitor can open a trail and move between stops without a drawn route.
2. Unlocated trails never show invented geometry or straight-line routes.
3. Passport progress stays on the device, with no required account or personal information.
4. QR stamp pages collect a stamp and state that a QR code does not prove attendance.
5. Passport reset asks for confirmation. Export and import work without personal information.
6. Events show times in the configured time zone, including a daylight-saving case.
7. Cancelled, postponed, sold-out, and archived events are handled when that status is supplied.
8. Favourites persist locally and use stable location IDs.
9. QR links are stable, human-readable, and free of secrets. The CLI can write PNG and SVG files.
10. Demonstration content stays fictional or illustrative.
11. Typecheck, lint, unit tests, and a production build pass.
12. Desktop and mobile browser checks are recorded.
13. Phases 4 to 6 are not started.
