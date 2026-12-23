## Why

Owners need to say where their complex is so it shows on the client map, and the panel should stop loading anything from Google.

## What Changes

- The complex form has an optional map where the owner places a pin (Leaflet and OpenStreetMap).
- The font is served by the app; unused Google Fonts and icon links are removed.

## Capabilities

### New Capabilities

- `complex-location`: placing a complex on the map.

### Modified Capabilities

None.

## Impact

New dependencies: `leaflet`, `react-leaflet`, `@fontsource/inter`. Needs the `replace-google` change of `rent-now-api`.
