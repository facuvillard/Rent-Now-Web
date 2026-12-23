# admin-console Specification

## Purpose

Permite al administrador gestionar usuarios, complejos y ver el ranking de uso.

## Requirements

### Requirement: Usuarios
La web SHALL crear, editar, habilitar y eliminar usuarios, sin contraseñas por defecto.

#### Scenario: Usuarios
- **WHEN** se crea un usuario
- **THEN** la persona recibe un enlace para definir su contraseña

### Requirement: Complejos y ranking
La web SHALL habilitar o deshabilitar complejos y mostrar el ranking de reservas por fecha.

#### Scenario: Complejos y ranking
- **WHEN** la habilitación falla
- **THEN** el interruptor conserva el estado real
