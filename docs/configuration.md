# Project configuration format

Each deployment has one primary configuration file. Content and geographic data live in separate files named by that configuration.

Default path: `examples/regional-tourism-destination/project.config.json`

Override with `LL_PROJECT_CONFIG`.

The file is JSON so it can be validated without executing project code.

## Required sections

| Field | Purpose |
| --- | --- |
| `schemaVersion` | Currently `1` |
| `contentStatus` | `fictional`, `illustrative`, or `client-supplied` |
| `project.name` | Project name |
| `project.clientOrganisation` | Client organisation |
| `project.type` | `heritage-trail`, `festival`, `tourism-destination`, `conservation`, or `other` |
| `project.websiteUrl` | Public site URL |
| `project.description` | Short description |
| `project.region` | Region label. This is text, not a coordinate. |
| `geography` | Bounding box, centre, and zoom, or an unlocated placeholder |
| `languages.supported` | Language tags |
| `languages.default` | Default language |
| `timeZone` | IANA time zone |
| `branding` | Brand-guide record, logo, colours, typography, radius |
| `contact` | Public contact details |
| `map` | Provider, tile URL, attribution, offline permission |
| `navigation` | Primary navigation items |
| `features` | Feature flags |
| `analytics` | Analytics settings |
| `offline` | Offline settings |
| `privacy` | Privacy settings |
| `search` | Search metadata |
| `social` | Social sharing metadata |
| `accessibility` | Accessibility statement fields |
| `data` | Relative paths to locations, trails, events, and passport files |

## Geography

Verified geography:

```json
{
  "status": "verified",
  "boundingBox": {
    "west": 0,
    "south": 0,
    "east": 0,
    "north": 0
  },
  "defaultCentre": { "longitude": 0, "latitude": 0 },
  "defaultZoom": 12,
  "source": "Name of the supplied dataset"
}
```

The zeros above are a shape example only. Real files must use coordinates from a supplied dataset. This repository's examples do not use verified geography.

Unlocated geography, used by every current example:

```json
{
  "status": "unlocated",
  "reason": "Demonstration configuration. Coordinates will be added only from a verified dataset."
}
```

Rules:

- `features.interactiveMap` may be true when `geography.status` is `verified`, or when an unlocated project supplies a cited `map.regionalView` for a Google base map.
- Unlocated projects must not invent place coordinates, a bounding box, or route geometry.
- A regional Google view must cite a published centre. Place markers stay off until coordinates are verified.
- Optional `map.categoryPins` gives each place category a pin colour and emoji. Search and category filters then limit which pins appear.
- Optional `map.guideTowns` lists town names that can filter the guide and the map when listings already name those towns.
- `gpsLocation` may be true only when geography is verified.

## Feature flags

Every flag is required and boolean:

- `interactiveMap`
- `locationDirectory`
- `categoryFilters`
- `gpsLocation`
- `search`
- `digitalPassport`
- `walkingTrails`
- `drivingTrails`
- `events`
- `workshops`
- `itineraryBuilder`
- `qrCodes`
- `offlineDownloads`
- `storytelling`
- `analytics`
- `multilingual`
- `externalBookingLinks`
- `favourites`
- `accessibilityFilters`

A missing flag is a validation error. Later modules must read these flags rather than assuming a feature exists.

## Map provider

```json
{
  "providerId": "none",
  "displayName": "No basemap in Phase 1",
  "tileUrl": null,
  "attributionHtml": null,
  "attributionRequired": false,
  "offlineTilesPermitted": false,
  "developmentOnly": false,
  "headerPhoto": {
    "status": "missing",
    "reason": "No verified photograph has been supplied."
  }
}
```

When a tile provider is set, `attributionHtml` is required and `attributionRequired` must be true. The application must never strip that attribution.

`openstreetmap-standard` is marked `developmentOnly: true` because OSM tile servers are not a production SLA and forbid offline downloads.

## Branding tokens

Fill these from the client's brand guide. The field-by-field worksheet is in `docs/branding.md`.

- `guide.title`, `guide.organisation`, `guide.version`, `guide.notes`
- `logoSrc`, `logoAlt`
- `colours.background`, `surface`, `text`, `mutedText`, `primary`, `primaryText`, `secondary`, `accent`, `focus`, `danger`
- `typography.headingFamily`, `bodyFamily`, `fontStylesheet`
- `radius`

Values are applied as CSS variables. Colour values must be hex strings. `fontStylesheet` is a root-relative file in this project, or `null`.

`map.headerPhoto` is the photograph at the top of the mapping area. Use `status: "missing"` until a real photograph is supplied. Do not invent one.

## Privacy and analytics defaults

- `privacy.collectPersonalInformation` defaults to false and must be false unless a later reviewed module needs it.
- `privacy.requireAccount` must be false for basic visitor experiences.
- `analytics.enabled` must match `features.analytics`.
- Analytics configuration must not include API secrets.

## Example configurations

All four examples are fictional or illustrative.

| Path | Archetype |
| --- | --- |
| `examples/heritage-walking-trail/project.config.json` | Heritage walking trail |
| `examples/regional-food-festival/project.config.json` | Regional food festival |
| `examples/regional-tourism-destination/project.config.json` | Regional tourism destination |
| `examples/conservation-interpretation/project.config.json` | Conservation and environmental interpretation |

Each example directory also contains `content/` notes and `data/` schema-valid placeholder datasets with unlocated records.

## Validation

`npm run validate` checks the active configuration and every example. `npm run build` runs the same validation first. Failures print:

```
Configuration error in examples/heritage-walking-trail/project.config.json
✖ Interactive map cannot be enabled while geography is unlocated
  → at features.interactiveMap
```

The process then exits with a non-zero status.
