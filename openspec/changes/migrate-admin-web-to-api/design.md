# Design

## Context

Web de dueños y administradores en React 18 + Vite 5 en JavaScript, con restos de Firebase, nombres de campos en español que la API no envía, re-exports `export { default }` inexistentes y sin tests útiles. Depende del contrato de `harden-and-complete-api` (rent-now-api).

## Goals / Non-Goals

**Goals:** todo en TypeScript estricto, datos solo desde la API, sin Firebase.

**Non-Goals:** rediseño visual, cambio de librería de componentes, paquete compartido entre los repos.

## Decisions

- **Cliente generado:** `openapi-typescript` + `openapi-fetch` desde una copia versionada de `openapi.json`, actualizada con `npm run api:sync`. Alternativa descartada: generar clases completas, más pesado. Se eliminan los alias y la capa en español.
- **Primero que compile, después tipar:** arreglar los re-exports, agregar TypeScript con `allowJs`, migrar por módulo y al final activar `strict` sin `allowJs`. Alternativa descartada: conversión de una sola vez, imposible de revisar.
- **Sesión:** un único proveedor; ante 401 cierra sesión y redirige.
- **Google:** Google Identity Services envía el ID token a la API.
- **Configuración:** `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID` y `VITE_GOOGLE_MAPS_KEY` como argumentos de build.
- **Imágenes genéricas** de deportes pasan de Firebase Storage a `src/assets`.
- **Tests:** Vitest, Testing Library y MSW.

## Risks / Trade-offs

- [El contrato cambia durante la migración] → sincronizar y dejar que el compilador marque las diferencias.
- [Pantallas que hoy nunca funcionaron no tienen referencia] → usar las specs y el historial anterior a la migración.
- [La clave de Maps sigue siendo pública en el navegador] → restringirla por dominio y crear una nueva.

## Migration Plan

Desplegar junto con la API; rollback a la imagen anterior en conjunto con ella.
