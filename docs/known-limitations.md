# Known limitations

Phase 6 is a commercial-readiness checkpoint. The following limitations are known and accepted for this phase.

- The four example projects stay unlocated. Interactive maps stay disabled.
- The Weddin dashboard shows a regional Google base map beside a paper guide. Place pins use Google Maps lookup coordinates. Unmatched listings stay off the map. Each category has its own pin colour and emoji. Search, round category chips, and round town chips limit which pins appear. Overlapping pins cluster at regional zoom. A clicked place leads with visitor-guide listing details. Coordinates, the Google lookup note, and the QR path stay in Record details.
- No Google Maps API key is stored in this repository. The official Maps Embed API needs `VITE_GOOGLE_MAPS_KEY`.
- Trail pages list stops only and never draw a route.
- Passport progress, favourites, and trail-stop markers stay in `localStorage`.
- Application cache and visitor data are separate.
- Map tiles are not downloaded. OpenStreetMap standard tiles remain development-only.
- Physical iOS Safari and Android Chrome testing has not been performed.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Analytics stay on the device. Demonstration reports are not real visitor analytics.
- Structured data omits coordinates for unlocated records.
- Public data export is generated only when publication is authorised.
- Vite preview does not apply Vercel or Netlify security headers.
- No live Vercel or Netlify deployment has been performed from this repository.
- Playwright end-to-end tests are not installed.
- Storytelling pages are not implemented.
- The package remains `UNLICENSED`.
- TypeScript stays on 6.0.3. ESLint stays on 10.17.0.
