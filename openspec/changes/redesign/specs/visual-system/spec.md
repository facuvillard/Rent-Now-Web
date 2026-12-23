## ADDED Requirements

### Requirement: Apariencia común
La web SHALL usar el tema común a los dos frontends para colores y tipografía, con una sola familia tipográfica, incluidos los mapas y los campos nativos.

#### Scenario: Misma identidad
- **WHEN** se abren las dos webs
- **THEN** comparten paleta, letra, barra superior y pantalla de ingreso

### Requirement: Agenda única
El panel SHALL mostrar los turnos y horarios libres de un día en una grilla por cancha y horario de comienzo, con las mismas acciones en el teléfono y en escritorio.

#### Scenario: Escritorio
- **WHEN** el dueño abre la agenda en una pantalla ancha
- **THEN** ve una columna por cancha y puede reservar tocando un horario libre

#### Scenario: Turno después de medianoche
- **WHEN** hay un turno que empieza pasada la medianoche
- **THEN** aparece al final del día elegido

### Requirement: Entrada directa
El panel SHALL abrir la agenda al ingresar cuando el dueño tiene un único complejo y está habilitado, y SHALL permitir volver a la lista de complejos.

#### Scenario: Un solo complejo
- **WHEN** ingresa un dueño con un complejo habilitado
- **THEN** ve la agenda de ese complejo
