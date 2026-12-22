# ADR 0003: Weddin regional Google base map

- Status: accepted for the Weddin visitor shell
- Date: 2026-12-22

## Context

The Weddin dashboard needs a live Google Maps base map with branding overlaid, in the same layout spirit as the Harden and Murrumburrah visitor map. Place coordinates from the 2023 visitor guide are still unverified, so pins and routes must stay off.

## Decision

- Show a regional Google Maps embed on the Weddin dashboard.
- Centre the view on the published Weddin Shire coordinates 33°54′S 148°09′E.
- Add place pins only from confident Google Maps lookups. Leave unmatched listings unlocated.
- Brand each pin with its category colour and emoji from `map.categoryPins`.
- Let search and category filters limit which pins appear on the map.
- Use the official Maps Embed API when `VITE_GOOGLE_MAPS_KEY` is supplied.
- Do not commit an API key.

## Consequences

- Search and the location list remain the way to find unlocated places.
- Leaflet stays available for later verified place maps.
- Hosting CSP allows Google Maps frames.
