# Geographic data import

Use the CSV template at `templates/locations.csv`. Leave `longitude` and `latitude` empty only when the record is intentionally unlocated. Never fill placeholder coordinates.

```bash
npm run import:locations -- --input path/to/locations.csv --output path/to/locations.json
npm run import:locations -- --input path/to/locations.csv --output path/to/locations.geojson --geojson
npm run quality
```

Supported inputs:

- CSV
- Structured JSON using the location collection schema
- GeoJSON FeatureCollection of Points
- GPX waypoints

The importer rejects missing required fields, duplicate IDs, incomplete coordinate pairs, and invalid coordinates. It does not invent coordinates or route geometries.

GPX import needs a waypoint name, a stable id in `<desc>`, coordinates, and a `<time>` date. Missing values fail the import.

GeoJSON export fails for unlocated records, because a Point cannot be written without supplied coordinates.

`npm run quality` writes `data-quality-report.json` for the active project. It checks duplicate IDs, missing required fields, region bounds when geography is verified, broken local image references, and invalid URLs.
