# Proposal

## Why

La web de dueños y administradores no puede funcionar: imports rotos, altas que no envían los datos, pantallas apoyadas en funciones vacías y dependencia de Firebase para fotos y mails.

## What Changes

- **BREAKING** Consumir solo el contrato nuevo de la API mediante un cliente tipado; eliminar Firebase.
- Alta y edición de complejos y espacios con fotos; calendario, reservas, clientes y reportes conectados.
- Administración de usuarios y complejos sin contraseñas por defecto.
- Se elimina el rol "encargado de complejo", que la API no soporta.
- TypeScript, tests y configuración por entorno en Docker.

## Capabilities

### New Capabilities
- `owner-access`: acceso y permisos en la web.
- `venue-management`: gestión de complejos y espacios.
- `reservation-desk`: calendario, reservas y reportes del dueño.
- `admin-console`: administración de la plataforma.

### Modified Capabilities

Ninguna.

## Impact

Todo `src/`, build y Docker. Requiere desplegado el cambio `harden-and-complete-api` de rent-now-api.
