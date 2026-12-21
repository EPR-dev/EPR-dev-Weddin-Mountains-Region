# ADR 0002: Phase 2 map stack

- Status: accepted for Phase 2
- Date: 2026-12-21

## Context

The brief names Leaflet as the initial mapping engine. Phase 1 recorded Leaflet 1.9.4 and React Leaflet 5.0.0 as later candidates. Phase 2 needs a map that can show verified points, clustering, and required attribution, while keeping a list alternative.

## Decision

- Use Leaflet 1.9.4 directly from React.
- Use Leaflet.markercluster 2.0.0 for clustering.
- Do not install `react-leaflet` 5.0.0.

## Reasons

- Leaflet 1.9.4 remains the last stable 1.x release. Leaflet 2 is still beta.
- `react-leaflet` 5.0.0 is compatible with React 19 and Leaflet 1.9, but npm publishes it under Hippocratic-2.1. This repository stays on packages whose licences are already accepted for the foundation stack.
- A thin React wrapper is enough for markers, clustering, bounds, reset view, and attribution.
- The approved example projects stay unlocated, so the map module remains inactive until a deployment supplies verified geography.

## Consequences

- Map rendering depends on the DOM and is checked in the browser rather than in jsdom.
- Attribution stays in configuration and is passed to Leaflet's attribution control. The visitor UI also shows the attribution text beside the map.
- OpenStreetMap standard tiles remain development-only.
