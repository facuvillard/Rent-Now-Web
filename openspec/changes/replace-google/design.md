## Context

`ComplexForm.tsx` serves both create and edit. The theme uses Inter only; `index.html` also loads Raleway and Material Icons from Google, both unused in `src`.

## Goals / Non-Goals

**Goals:** place a pin with a finger or mouse; no requests to Google.
**Non-Goals:** address search or geocoding.

## Decisions

- Tap the map to place the pin, drag to adjust; "Use my location" centres it (browser geolocation, only on request).
- Without a pin the map starts on Córdoba.
- Tiles from the public OpenStreetMap server with visible attribution; `VITE_MAP_TILES_URL` switches provider.
- `VITE_MAP_TILES_URL` is added to `.env.example`, Dockerfile, compose and README.

## Risks / Trade-offs

- The public tile server is only for light use (operations.osmfoundation.org/policies/tiles) → the variable allows another provider.
