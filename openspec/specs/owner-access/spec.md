# owner-access Specification

## Purpose

Controla quién entra a la web de gestión y qué puede ver.

## Requirements

### Requirement: Acceso por rol
La web SHALL mostrar a cada OWNER solo la gestión de sus complejos y a cada ADMIN la consola de administración.

#### Scenario: Acceso por rol
- **WHEN** un CLIENT ingresa
- **THEN** ve un aviso de acceso denegado

### Requirement: Sesión y recuperación
La web SHALL cerrar sesiones inválidas y permitir restablecer la contraseña de verdad.

#### Scenario: Sesión y recuperación
- **WHEN** la API responde 401
- **THEN** redirige al login

### Requirement: Contacto y ayuda
La web SHALL enviar los formularios de contacto y ayuda a través de la API.

#### Scenario: Contacto y ayuda
- **WHEN** la API limita el envío
- **THEN** muestra que se debe reintentar más tarde
