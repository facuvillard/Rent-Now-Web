# venue-management Specification

## Purpose

Permite al dueño mantener sus complejos y espacios.

## Requirements

### Requirement: Alta de complejo
La web SHALL registrar un complejo con datos, ubicación, horarios y fotos, y mostrar éxito solo si se guardó.

#### Scenario: Alta de complejo
- **WHEN** se completa el asistente
- **THEN** el complejo aparece en "Mis complejos" con todos sus datos

### Requirement: Edición
La web SHALL editar por separado datos, ubicación, horarios, parámetros y fotos, y solicitar la baja.

#### Scenario: Edición
- **WHEN** se guardan solo los horarios
- **THEN** las demás secciones no cambian

### Requirement: Espacios
La web SHALL crear, editar y dar de baja espacios con sus fotos.

#### Scenario: Espacios
- **WHEN** falla la subida de una foto
- **THEN** avisa y conserva lo ya cargado en el formulario
