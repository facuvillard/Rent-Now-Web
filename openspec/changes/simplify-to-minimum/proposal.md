## Why

El panel tiene reportes, portada y configuraciones que no hacen falta para operar una cancha.

## What Changes

- **BREAKING** El panel del dueño queda en tres pantallas: Agenda, Canchas y Mi complejo.
- Agenda de un día con todas las canchas en columnas; reserva de mostrador con nombre, teléfono y hora.
- Alta y edición de complejo en un solo formulario.
- Administración: crear usuarios, habilitarlos y habilitar complejos.
- Se sacan reportes, valoraciones, pendientes, notificaciones, portada, contacto, ayuda, Google y mapas.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `reservation-desk`, `venue-management`, `owner-access`, `admin-console`

## Impact

Necesita el cambio `simplify-to-minimum` de `rent-now-api`. Salen Nivo y la configuración de Google.
