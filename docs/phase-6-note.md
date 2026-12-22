# Phase 6 note

Phase 6 implements commercial-readiness work only. Earlier pull requests stay unmerged unless Eric asks.

Earlier rules stay in force:

- Never invent coordinates or route geometries.
- Keep maps off without verified geography.
- Demonstration content stays fictional.
- Passport progress and favourites stay on the device.
- Do not cache map tiles unless the provider terms explicitly allow it.
- Do not collect names, emails, precise visitor location, or fingerprints.
- Never commit secrets.
- Do not claim formal security, privacy, or accessibility certification.

## Proposed implementation

- Write a threat model and security review covering XSS, imported content, URL injection, secrets, dependencies, permissions, client isolation, sensitive geography, and personal data.
- Add Content Security Policy and other security headers to Vercel and Netlify configs. Keep Referer available for map tiles.
- Escape JSON-LD so imported text cannot break out of a script tag.
- Add `rel="noopener noreferrer"` to external website, booking, ticket, and navigation links.
- Emit `health.json` at build time and add a `/health` page that shows no secrets or visitor data.
- Add a health-check script that writes a machine-readable report for a local `dist/` build or a live URL.
- Lazy-load the map module so Leaflet stays out of the initial bundle when maps are off.
- Add a project scaffolding CLI that writes unlocated fictional starter files, hosting config, and a release checklist. It must not copy secrets or real visitor data.
- Add hosting, monitoring, deployment, rollback, and the remaining operator documentation.
- Record actual typecheck, lint, test, build, health-check, and browser results. Record Lighthouse only if it can be run.

## Dependencies

No new runtime package is required. Hosting configs, the health check, and the scaffolding CLI are first-party. Playwright stays uninstalled; browser checks continue with the existing Chrome environment.

## Risks

- A Content Security Policy that is too strict can break the service worker, Leaflet, or map tiles.
- A Content Security Policy that is too loose leaves XSS easier to exploit.
- SPA fallbacks that hide static place pages would weaken discoverability.
- Scaffolding that invents coordinates would breach the geography rules.
- Automated scans do not prove the system is secure, private, or accessible.
- Physical device testing and a live Vercel or Netlify deploy cannot be completed in this environment.

## Acceptance criteria

1. The threat model and security review are committed and do not claim certification.
2. Vercel and Netlify configs include SPA fallback, HTTPS-oriented headers, and a Content Security Policy.
3. JSON-LD is escaped. External links use `noopener noreferrer`.
4. `health.json` and `/health` expose no secrets or visitor data.
5. The health-check script writes a machine-readable report and fails on missing critical files.
6. The scaffolding CLI generates a valid unlocated project and copies no secrets.
7. The map module is lazy-loaded. Maps stay off for unlocated examples.
8. Operator documentation covers hosting, monitoring, release, rollback, and known limitations.
9. Typecheck, lint, unit tests, and a production build pass.
10. Desktop and mobile browser checks are recorded.
11. No secrets are committed.
