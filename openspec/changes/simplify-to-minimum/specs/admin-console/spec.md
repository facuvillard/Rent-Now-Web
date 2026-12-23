## ADDED Requirements

### Requirement: Habilitación de complejos
La web SHALL habilitar o deshabilitar complejos.

#### Scenario: Falla
- **WHEN** la habilitación falla
- **THEN** el interruptor conserva el estado real

## MODIFIED Requirements

### Requirement: Usuarios
La web SHALL crear usuarios sin contraseñas por defecto y habilitarlos o deshabilitarlos.

#### Scenario: Usuarios
- **WHEN** el administrador crea un dueño
- **THEN** recibe un enlace para definir su contraseña

## REMOVED Requirements

### Requirement: Complejos y ranking
**Reason**: Se saca el ranking.
**Migration**: Queda `Habilitación de complejos`.

