## 1. Base visual

- [x] 1.1 `src/theme.ts` común: primario `#FCC931` con texto `#1E293B`, Inter, botones de texto y enlaces oscuros, altura táctil mínima de 44 px
- [x] 1.2 Reemplazar colores sueltos en los componentes por los del tema

## 2. Navegación

- [x] 2.1 Barra inferior por debajo de 900 px (dueño y administrador), sin `Sidebar`; soporte y salir en un menú de la barra superior; tests
- [x] 2.2 Quitar la tarjeta de título y las migas en el teléfono; achicar el título en escritorio

## 3. Agenda en el teléfono

- [x] 3.1 Función que arma las filas (turnos + comienzos libres sin choque) con tests de superposición y medianoche
- [x] 3.2 Vista de lista: día con "Hoy/Mañana/fecha", pestañas por cancha, Pagado/Debe, mantenimiento y errores; tests de reservar, cobrar y cancelar
- [x] 3.3 Elegir lista o columnas según el ancho; la fila libre abre la reserva con cancha y horario puestos

## 4. Pantallas restantes

- [x] 4.1 Diálogos a pantalla completa en el teléfono, botón principal abajo
- [x] 4.2 Canchas, Mi complejo, registro y login en una columna a 360 px
- [x] 4.3 `DataTable` como lista de tarjetas en el teléfono; tests

## 5. Cierre

- [x] 5.1 Typecheck, tests, build y `openspec validate mobile-ux --strict`
- [x] 5.2 Recorrido contra la API a 360 px y en escritorio
