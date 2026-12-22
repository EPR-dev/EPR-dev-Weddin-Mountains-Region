# Technical and licensing risks

This note records risks identified before Phase 1 implementation. It is not a security, privacy, or accessibility certification.

## Map provider attribution and tile terms

The brief selects Leaflet as the initial mapping engine and requires provider abstraction. Leaflet is a rendering library. Tiles and geocoding come from a separate provider, each with its own terms.

### OpenStreetMap data

OpenStreetMap data is licensed under the Open Data Commons Open Database License (ODbL). Any later use of OSM data must:

- Credit OpenStreetMap and its contributors.
- Make clear that the data is available under the ODbL.
- Follow the OSMF attribution guidelines for the way the data is shown.

Australia extract note from the OSM copyright page: OSM in Australia incorporates or was developed using Administrative Boundaries © Geoscape Australia, licensed by the Commonwealth of Australia under CC BY 4.0. Client projects that reuse OSM-derived Australian boundaries need to keep that notice where it applies.

Sources:

- https://www.openstreetmap.org/copyright
- https://operations.osmfoundation.org/policies/tiles/

### OpenStreetMap standard raster tiles

`https://tile.openstreetmap.org/{z}/{x}/{y}.png` is a community-funded service with no SLA. The tile usage policy requires, among other conditions:

- Visible licence attribution, typically “© OpenStreetMap contributors”, not hidden under UI.
- A valid Referer from websites. A restrictive Referrer-Policy that strips Referer is not allowed.
- Cache behaviour that honours HTTP caching headers.
- No bulk download, prefetch of tiles the visitor is not viewing, or offline city/region downloads.

Offline use of `tile.openstreetmap.org` is not permitted. Phase 4 must not add an OSM “download this area” feature.

Because access can be withdrawn, especially for commercial services, OSM standard tiles are a poor default for paid client deployments. The framework therefore:

- Records `openstreetmap-standard` as a development-only provider option.
- Requires attribution strings in configuration.
- Renders a map only when a project supplies verified geography and enables the interactive-map flag.
- Keeps required attribution visible whenever a basemap is shown.

A production client should use a provider whose terms allow the expected traffic, caching, and attribution model, or self-hosted tiles. The configuration schema keeps `tileUrl`, `attributionHtml`, and `offlineTilesPermitted` explicit so a later deployment can switch providers without rewriting modules.

### Other providers

Commercial tile services, MapTiler, Mapbox, and self-hosted Protomaps or raster sets each have separate keys, quotas, attribution, and offline rules. API keys must never be committed. Public browser keys, if used later, must be restricted by domain.

Nominatim and other OSM search APIs have their own usage policies. Phase 2 search must not treat public OSM endpoints as an unrestricted geocoder.

## Geographic data integrity

- Invented coordinates or route geometries would produce false visitor guidance. The schemas allow unlocated demonstration records and reject silent defaults such as `[0, 0]`.
- Straight lines between stops must never be shown as walking or driving routes.
- Culturally restricted or sensitive locations must be withholdable from public datasets.
- Stable IDs are required so later favourites, stamps, and QR links survive content updates.

## Privacy

- Basic visitor experiences must work without accounts.
- Passport and favourite data stay on the device by default.
- Analytics, when added, must not collect names, emails, fingerprints, or continuous GPS histories.
- Precise visitor location must not be stored in analytics.
- The repository is public. No credentials or private client data belong in git.

## Accessibility

- The target is WCAG 2.2 AA. Automated checks and lint rules help; they do not certify compliance.
- Map content needs a list alternative from Phase 2 onward.
- Unknown accessibility fields stay unknown.

## Security

- Imported HTML, Markdown, URLs, and GeoJSON are untrusted until validated and sanitised.
- Configuration can contain public URLs. It must not contain secrets.
- Later serverless endpoints need validation, rate limiting, and a separate review.
- Dependency updates need monitoring. Phase 1 CI does not yet include vulnerability scanning; that is recorded as a limitation.

## Toolchain risks

- TypeScript 7 is current, but typescript-eslint cannot use it as the `typescript` package. The project stays on TypeScript 6.0.3 until that changes.
- ESLint 10 is current. jsx-a11y 6.10.2 still declares support only through ESLint 9, so that plugin is deferred rather than forced in with an override.
- Leaflet 2 is beta. Phase 2 should start on Leaflet 1.9.4 unless a later review accepts the rewrite.
- Vite 8 is a bundler change from earlier Vite majors. The official React plugin 6 is the matching pair.

## Licensing of this repository

The GitHub repository currently has no licence file. Until Eric chooses a licence, the code should be treated as unpublished proprietary work of Legend & Layer, not as open source. Adding a licence is a review item, not a Phase 1 code change.

## Demonstration content

All example projects, organisations, places, events, and passport campaigns in this repository are fictional or illustrative. They are not real clients, venues, or visitor datasets.
