## Context

React 18 + TypeScript con cliente generado desde `openapi.json`.

## Goals / Non-Goals

**Goals:** menos pantallas y clics.
**Non-Goals:** rediseño visual o cambio de librería de componentes.

## Decisions

- **Agenda** con `react-big-calendar` y sus columnas por recurso (una por cancha), solo vista de día con selector de fecha. Tocar un hueco abre la reserva; tocar un turno permite cancelar o marcar pago.
- **Historial** sale: se navega la agenda por fecha.
- **`/`** lleva al login.
- **Soporte:** link a WhatsApp con `VITE_SUPPORT_WHATSAPP`; sin valor no se muestra.
- **Fotos** se mantienen con el componente actual.

## Risks / Trade-offs

- Muchas canchas no entran en el ancho de un teléfono → la agenda se desplaza en horizontal.
- Sin portada no hay captación de complejos nuevos → queda el link de WhatsApp en el login.
