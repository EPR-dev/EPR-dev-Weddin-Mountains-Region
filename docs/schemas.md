# Initial data schemas

Runtime validation uses Zod 4. TypeScript types are inferred from the same schemas so compile-time and runtime shapes stay aligned.

Unknown keys are rejected. Demonstration records must declare `contentStatus` as `fictional` or `illustrative`.

## Shared primitives

| Name | Rule |
| --- | --- |
| Stable ID | Lowercase kebab-case, 2–64 characters, starts with a letter. Example: `lantern-street-hall`. |
| URL | Absolute `https` URL, or a root-relative path for local assets. |
| Content status | `fictional`, `illustrative`, or `client-supplied`. |
| Geometry status | `verified` or `unlocated`. |
| Language tag | BCP 47, for example `en-AU`. |
| Time zone | IANA name, for example `Australia/Sydney`. |
| ISO date | `YYYY-MM-DD`. |
| ISO datetime | ISO 8601 with offset. |

### Coordinates

When present, a coordinate pair is WGS84:

- `longitude`: number, -180 to 180
- `latitude`: number, -90 to 90

The pair `[0, 0]` is rejected unless a dataset explicitly documents that Null Island is the intended location. Demonstration files in this repository do not use coordinates.

A record with `geometryStatus: "unlocated"` must omit coordinates and geometry. A record with `geometryStatus: "verified"` must include valid coordinates or geometry.

## Locations

A location collection is a JSON document:

```json
{
  "contentStatus": "fictional",
  "locations": []
}
```

Each location supports:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable ID |
| `name` | yes | Display name |
| `category` | yes | Primary category |
| `subcategories` | no | String list |
| `description` | yes | Plain text |
| `geometryStatus` | yes | `verified` or `unlocated` |
| `coordinates` | when verified | `{ longitude, latitude }` |
| `images` | no | `{ src, alt, credit }` |
| `openingHours` | no | Human-readable text; unknown if omitted |
| `contact` | no | Phone, email, website |
| `website` | no | URL |
| `bookingUrl` | no | URL |
| `address` | no | Text; not a substitute for coordinates |
| `accessibility` | no | Unknown fields stay omitted or `"unknown"` |
| `amenities` | no | String list |
| `navigationUrl` | no | External maps URL, only when coordinates are verified |
| `interpretiveContent` | no | Text |
| `media` | no | Audio or video URLs with credits |
| `tags` | no | String list |
| `relatedLocationIds` | no | Stable IDs |
| `passportEligible` | no | Boolean, default false |
| `trailIds` | no | Stable IDs |
| `lastUpdated` | yes | ISO date |
| `contentStatus` | yes | Fictional, illustrative, or client-supplied |

Accessibility object fields, all optional, each `"yes" | "no" | "unknown"` or descriptive text where noted:

- `wheelchairAccess`
- `accessibleParking`
- `accessibleToilets`
- `pathSurface`
- `seating`
- `gradients`
- `sensoryConsiderations`

Omitted or `"unknown"` means unknown. The schema does not coerce missing values to accessible or inaccessible.

## Trails

```json
{
  "contentStatus": "fictional",
  "trails": []
}
```

Each trail supports:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable ID |
| `name` | yes | |
| `description` | yes | |
| `travelMode` | yes | `walking`, `driving`, `cycling`, or `mixed` |
| `geometryStatus` | yes | `verified` or `unlocated` |
| `geometry` | when verified | GeoJSON LineString or MultiLineString in WGS84 |
| `stopOrder` | yes | `ordered` or `unordered` |
| `stops` | yes | `{ locationId, sequence? }` |
| `distance` | no | `{ value, unit, source }` |
| `duration` | no | `{ value, unit, source }` |
| `difficulty` | no | Text |
| `accessibility` | no | Same unknown-safe pattern as locations |
| `parking` | no | Text |
| `amenities` | no | Text |
| `startLocationId` | no | Stable ID |
| `endLocationId` | no | Stable ID |
| `safety` | no | Text |
| `seasonalConsiderations` | no | Text |
| `passportCollectionId` | no | Stable ID |
| `contentStatus` | yes | |

`source` on distance and duration is `supplied` or `estimated`. Estimated values must be labelled as estimates in later UI. Phase 1 does not calculate distances.

If `geometryStatus` is `unlocated`, `geometry` must be omitted. The schema never accepts a generated straight line as a substitute.

## Events

```json
{
  "contentStatus": "fictional",
  "timeZone": "Australia/Sydney",
  "events": []
}
```

Each event supports:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable ID |
| `name` | yes | |
| `description` | yes | |
| `start` | yes | ISO datetime with offset |
| `end` | yes | ISO datetime with offset |
| `timeZone` | no | Overrides collection time zone |
| `locationId` | no | Stable ID |
| `status` | yes | `scheduled`, `cancelled`, `postponed`, `sold-out`, `completed`, `archived` |
| `attendance` | yes | `free`, `ticketed`, or `registration` |
| `ticketUrl` | when ticketed | External URL only |
| `categories` | no | Includes workshop, vendor, entertainment |
| `contentStatus` | yes | |

The framework does not process payments. Ticket URLs point at external services.

## Passport

```json
{
  "contentStatus": "fictional",
  "campaigns": []
}
```

Each campaign supports:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable ID |
| `name` | yes | |
| `description` | yes | |
| `startsOn` | no | ISO date |
| `endsOn` | no | ISO date |
| `storage` | yes | `local` for Phase 1 schema; accounts are out of scope |
| `allowManualStamps` | yes | Default false |
| `stamps` | yes | Stamp definitions |
| `milestones` | no | `{ id, requiredCount, label }` |
| `contentStatus` | yes | |

Each stamp supports:

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Stable ID |
| `name` | yes | |
| `method` | yes | `location`, `qr`, or `manual` |
| `locationId` | when method is location | Stable ID |
| `collectionRadiusMetres` | when method is location | Positive number, supplied by the project |
| `qrSlug` | when method is qr | Human-readable slug, no secrets |
| `artwork` | no | Local asset path |

Manual stamps are invalid unless the campaign sets `allowManualStamps` to true.

Passport progress is not part of the published dataset. Progress stays on the visitor's device in later phases.

## Configuration

See `docs/configuration.md`. The configuration schema is the fifth required schema and includes feature flags, branding, map provider metadata, privacy, offline, analytics, and accessibility settings.

## Validation behaviour

- Parse with Zod `safeParse`.
- Format failures with `z.prettifyError()`, then prefix the source file path.
- Exit non-zero on any error.
- Do not coerce missing coordinates to a default centre.
- Do not drop invalid records and continue.
