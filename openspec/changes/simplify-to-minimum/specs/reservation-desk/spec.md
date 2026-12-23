## MODIFIED Requirements

### Requirement: Calendario y listados
La web SHALL mostrar las reservas confirmadas de un día, con una columna por cancha.

#### Scenario: Calendario y listados
- **WHEN** el dueño elige otra fecha
- **THEN** ve los turnos de ese día

### Requirement: Operación de reservas
La web SHALL crear reservas simples o semanales con nombre y teléfono, cancelarlas y marcar el pago.

#### Scenario: Operación de reservas
- **WHEN** la API responde conflicto
- **THEN** se muestra el motivo y no se informa éxito

## REMOVED Requirements

### Requirement: Reportes y opiniones
**Reason**: Se saca para dejar solo lo necesario para reservar y ver la agenda.
**Migration**: Se usa la agenda.

