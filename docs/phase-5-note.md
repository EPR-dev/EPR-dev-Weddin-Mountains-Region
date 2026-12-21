# Phase 5 note

Phase 5 implements analytics and discoverability only. Phase 6 stays out of scope until this phase is implemented.

Earlier pull requests stay unmerged unless Eric asks. Demonstration content stays fictional. Coordinates are never invented.

## Proposed implementation

- Record a small set of local analytics events: project visit, location view, category interaction, search, trail start and completion, passport stamp, booking click, QR entry, offline download, and navigation click.
- Store only event type, path, optional stable IDs, and time. Do not store names, emails, precise location, or fingerprints.
- Keep analytics off unless configuration enables it. The tourism example may enable a local demonstration provider with no remote endpoint.
- Add a `/reports` demonstration dashboard labelled as demonstration data. Export aggregate CSV only.
- Distinguish page views, interactions, and device-level session estimates from verified visits.
- Emit Schema.org JSON-LD for places, trails, and events using only supplied fields. Omit coordinates when a record is unlocated.
- Generate `sitemap.xml`, `robots.txt`, and static HTML pages for locations, trails, and events at build time.
- Export public JSON only when `publication.authorised` is true.

## Dependencies

No analytics SDK is added. Events stay on the device unless a later reviewed provider is configured.

## Risks

- Demonstration counts could be mistaken for real visitor analytics if the label is missing.
- Structured data that invents coordinates would breach the geography rules.
- Publishing unauthorised datasets would expose content the owner did not approve.
- A custom analytics endpoint is out of scope; no serverless collector is added.

## Acceptance criteria

1. Analytics events contain no names, emails, precise location, or fingerprints.
2. The reporting page labels demonstration data.
3. Structured data matches the visible content and omits invented geography.
4. Sitemap and static location pages are generated.
5. Public export happens only when publication is authorised.
6. Typecheck, lint, unit tests, and a production build pass.
7. Desktop and mobile browser checks are recorded.
