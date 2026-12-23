# Tasks

## 1. Base
- [x] 1.1 Corregir los re-exports rotos y declarar dependencias; verificar `npm run build` y que `npm run dev` carga la portada
- [x] 1.2 Agregar Vitest, Testing Library y MSW, reemplazar el test de ejemplo; verificar `npm test`
- [x] 1.3 Agregar TypeScript (`allowJs`) y `npm run typecheck`; verificar en verde
- [x] 1.4 Copiar `openapi.json`, generar tipos y cliente con manejo de 401 y errores; tests del cliente

## 2. Acceso
- [x] 2.1 Sesión, permisos CASL (sin rol encargado), rutas y recuperación de contraseña; tests por rol
- [x] 2.2 Contacto y ayuda por la API; tests

## 3. Complejos y espacios
- [x] 3.1 Subida de fotos contra la API en el componente común; tests
- [x] 3.2 Asistente de alta de complejo; test de que se envían todos los pasos
- [x] 3.3 Edición por secciones y solicitud de baja; tests
- [x] 3.4 Alta, edición y baja de espacios; tests

## 4. Reservas y reportes
- [x] 4.1 Calendario, historial y pendientes; tests
- [x] 4.2 Reserva de mostrador, clientes, turnos fijos, cambios de estado y pago; tests incluido el 409
- [x] 4.3 Panel, concurrencia, valoraciones y notificaciones; tests

## 5. Administración
- [x] 5.1 Usuarios (alta con enlace de contraseña, edición, baja); tests
- [x] 5.2 Habilitación de complejos y ranking; tests

## 6. Cierre
- [x] 6.1 Eliminar Firebase, alias en español, funciones de relleno y claves escritas en el código; verificar que buscar `firebase` en `src` no da resultados
- [x] 6.2 Convertir lo restante y activar `strict` sin `allowJs`; verificar `npm run typecheck`
- [x] 6.3 Pasar variables como build args en Dockerfile y compose, agregar `.env.example` y actualizar README; verificar que la imagen apunta a la URL configurada

## 7. Integración
- [x] 7.1 Recorrer contra la API real alta de complejo y espacio, reserva, confirmación, reportes y administración
