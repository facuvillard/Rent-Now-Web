## Context

`src/theme.ts` es igual en rent-now-admin-web y rent-now-client-web y tiene que seguir siéndolo.

## Goals / Non-Goals

**Goals:** una sola apariencia, menos elementos por pantalla, todo lo tocable de al menos 44 px.
**Non-Goals:** modo oscuro, cambios en la API, paquete compartido entre repos.

## Decisions

- **La tinta es el color primario y el amarillo marca la acción principal y lo elegido.** Un amarillo primario no se lee como texto sobre blanco y obligaba a corregir cada componente.
- **Archivo, servida por la app.** Una sola familia variable reemplaza los archivos por peso.
- **Superficies planas:** borde de un píxel en lugar de sombras.
- **Los colores salen del tema;** en las pantallas no hay valores sueltos.
- **Grilla propia para la agenda.** Cada fila es un horario de comienzo y cada columna una cancha; un turno ocupa las filas que dura. Los horarios vienen de la API, así que desaparece el corrimiento de medianoche que pedía el calendario.
- **Una sola barra.** Los tres destinos entran en la barra; un menú lateral ocupaba lugar sin agregar nada.

## Risks / Trade-offs

- Teléfonos con iOS anterior a 17 quedan afuera del soporte de Material UI 9.
