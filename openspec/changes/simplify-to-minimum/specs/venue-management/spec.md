## MODIFIED Requirements

### Requirement: Alta de complejo
La web SHALL registrar un complejo en un solo formulario con nombre, teléfono, dirección, horarios y fotos, y mostrar éxito solo si se guardó.

#### Scenario: Alta de complejo
- **WHEN** el dueño envía el formulario válido
- **THEN** ve que queda pendiente de habilitación

### Requirement: Edición
La web SHALL editar esos mismos datos en ese formulario.

#### Scenario: Edición
- **WHEN** el dueño cambia los horarios
- **THEN** se guardan y se informa

### Requirement: Espacios
La web SHALL crear, editar y dar de baja canchas con nombre, deporte, precio, duración del turno, estado y fotos.

#### Scenario: Espacios
- **WHEN** el dueño elige 90 minutos
- **THEN** la agenda ofrece turnos de 90

