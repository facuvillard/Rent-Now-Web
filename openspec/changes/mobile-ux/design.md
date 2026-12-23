## Context

React + Material UI. `Agenda.tsx` usa react-big-calendar con las canchas como recursos; `Page`, `Sidebar`, `Navbar`,
`Dialog` y `DataTable` son compartidos por todas las pantallas. Diseño de origen: `docs/superpowers/specs/2026-12-23-ux-mobile-design.md`
(carpeta `Projects`).

## Goals / Non-Goals

**Goals:** ver el día, reservar y cobrar desde el teléfono; 360 px sin scroll horizontal; áreas táctiles de 44 px.
**Non-Goals:** funciones nuevas, cambios de API, otra librería visual, modo oscuro.

## Decisions

- **Corte en 900 px** (`theme.breakpoints.down('md')`): incluye tablets angostas, donde el menú lateral molesta.
- **Lista propia en el teléfono** en lugar de la vista de calendario, que no permite el formato de fila. El calendario
  se mantiene desde 900 px y comparte datos y diálogos.
- **Filas libres** = comienzos que devuelve `slots` para la cancha y que no se pisan con un turno confirmado. La
  función que arma las filas es pura y se prueba sola.
- **Tema:** el mismo `theme.ts` en ambos repos (copiado; un paquete compartido no se justifica).

## Risks / Trade-offs

- En canchas de 90/120 min los comienzos libres se superponen entre sí → cada fila muestra desde y hasta.
- Dos vistas de agenda para mantener → comparten carga, diálogos y avisos.
