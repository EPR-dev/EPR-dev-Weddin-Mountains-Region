# Mapping provider configuration

Leaflet maps render only when geography is verified, `features.interactiveMap` is true, and a tile URL plus attribution are configured.

A regional Google base map may render when `map.providerId` is `google-maps` and `map.regionalView` cites a published centre and zoom. Place pins appear only for listings with verified coordinates. `map.categoryPins` sets a colour and emoji for each category. Search, category chips, and optional `map.guideTowns` chips limit which pins appear. Overlapping pins cluster until the map is zoomed in.

OpenStreetMap standard tiles are development-only. Their usage policy forbids offline downloads, so the service worker never caches those tiles.

A production client should use a provider whose terms allow the expected traffic, caching, and attribution. Keep `offlineTilesPermitted` false unless the provider explicitly allows offline tiles.

Never remove required attribution.

## Header photograph

The mapping area always starts with a photo-shaped header from `map.headerPhoto`.

- `status: "supplied"` shows `src`, with `alt` and `credit`.
- `status: "missing"` shows a labelled placeholder that says the real photo is missing.

The placeholder is not a photograph of a place. Supplying a header photograph does not verify geography and does not enable the interactive map.
