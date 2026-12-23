## ADDED Requirements

### Requirement: Navegación en el teléfono
Por debajo de 900 px de ancho la web SHALL mostrar la navegación en una barra inferior fija, sin menú lateral, y SHALL NOT requerir desplazamiento horizontal a 360 px.

#### Scenario: Dueño en el teléfono
- **WHEN** un dueño abre un complejo en una pantalla de 360 px
- **THEN** ve abajo Agenda, Canchas y Mi complejo, y arriba un menú con soporte y salir

#### Scenario: Administrador en el teléfono
- **WHEN** un administrador ingresa desde el teléfono
- **THEN** ve abajo Complejos y Usuarios, y cada registro como una tarjeta con sus acciones

### Requirement: Agenda como lista
En el teléfono la agenda SHALL mostrar, para una cancha y un día, los turnos confirmados y los horarios libres en orden horario.

#### Scenario: Día con turnos
- **WHEN** se abre un día con un turno pagado y uno sin pagar
- **THEN** cada fila muestra desde, hasta, nombre y "Pagado" o "Debe"

#### Scenario: Reservar un horario libre
- **WHEN** toca una fila libre, escribe el nombre y confirma
- **THEN** el turno aparece en la lista

#### Scenario: Cobrar
- **WHEN** toca un turno y marca "Pagado"
- **THEN** la fila pasa a "Pagado"

#### Scenario: Cambio de cancha o de día
- **WHEN** elige otra cancha o usa las flechas de día
- **THEN** la lista muestra solo los datos de esa selección

#### Scenario: Cancha en mantenimiento
- **WHEN** elige una cancha en mantenimiento
- **THEN** ve sus turnos y un aviso, sin filas libres

#### Scenario: Falla la carga
- **WHEN** no se pueden obtener turnos u horarios
- **THEN** muestra el mensaje de error y no presenta horarios como libres

### Requirement: Diálogos y controles táctiles
En el teléfono los diálogos SHALL ocupar toda la pantalla y los controles táctiles SHALL medir al menos 44 px.

#### Scenario: Nueva reserva
- **WHEN** se abre el diálogo de reserva
- **THEN** ocupa toda la pantalla y el botón principal queda abajo

### Requirement: Identidad común
La web SHALL usar la misma paleta y tipografía que la web de clientes, y SHALL NOT mostrar texto amarillo sobre fondo claro.

#### Scenario: Enlaces
- **WHEN** hay un enlace o botón de texto sobre fondo claro
- **THEN** se ve en color oscuro
