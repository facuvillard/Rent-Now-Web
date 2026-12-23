## ADDED Requirements

### Requirement: Placing the complex
The complex form SHALL let the owner optionally place and move a pin on an OpenStreetMap map, and SHALL save its position with the complex.

#### Scenario: New pin
- **WHEN** the owner taps the map and saves
- **THEN** the position is stored with the complex

#### Scenario: No pin
- **WHEN** the owner saves without a pin
- **THEN** the complex is saved without a location

#### Scenario: Geolocation denied
- **WHEN** the owner asks for their location and the browser refuses
- **THEN** a message says so and the map still works

### Requirement: No Google requests
The panel SHALL NOT load fonts, scripts or maps from Google.

#### Scenario: Page load
- **WHEN** any screen loads
- **THEN** no request goes to a Google domain
