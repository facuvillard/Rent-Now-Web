# reservation-desk Specification

## Purpose

Permite al dueño operar las reservas del día y revisar su actividad.

## Requirements

### Requirement: Calendario y listados
La web SHALL mostrar las reservas reales por espacio, semana, historial y pendientes.

#### Scenario: Calendario y listados
- **WHEN** hay reservas en estado CREADA
- **THEN** aparecen en la lista de pendientes

### Requirement: Operación de reservas
La web SHALL crear reservas simples o fijas para clientes, confirmarlas, cancelarlas, marcar inasistencia y registrar pagos.

#### Scenario: Operación de reservas
- **WHEN** el turno ya está ocupado
- **THEN** muestra el conflicto y no informa éxito

### Requirement: Reportes y opiniones
La web SHALL mostrar el panel, la concurrencia y las valoraciones con datos del servidor.

#### Scenario: Reportes y opiniones
- **WHEN** no hay datos en el período
- **THEN** muestra un estado vacío
