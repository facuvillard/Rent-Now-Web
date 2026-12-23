# RentNow — Administración

Panel web para dueños de complejos deportivos y para la administración de la plataforma.
Todos los datos salen de [rent-now-api](https://github.com/facuvillard/rent-now-api).

## Qué hace

- **Dueño de complejo:** alta y edición de complejos y espacios, calendario, reservas de mostrador y turnos fijos,
  aprobación de reservas de la app, cobros, panel del día, reporte de concurrencia y valoraciones.
- **Administrador de la plataforma:** usuarios, habilitación de complejos y ranking de uso.

Una cuenta de cliente puede iniciar sesión pero no accede al panel.

## Desarrollo

Necesitás Node 20 o superior y la API corriendo.

```bash
cp .env.example .env
npm install
npm run dev
```

La app queda en `http://localhost:3000` (tiene que estar en `CORS_ALLOWED_ORIGINS` de la API).

| Variable | Para qué |
| --- | --- |
| `VITE_API_URL` | URL de la API, con `/api` |
| `VITE_GOOGLE_CLIENT_ID` | Ingreso con Google (opcional) |
| `VITE_GOOGLE_MAPS_KEY` | Mapas (opcional) |

## Comandos

| Comando | |
| --- | --- |
| `npm test` | Tests (Vitest, Testing Library, MSW) |
| `npm run typecheck` | TypeScript estricto |
| `npm run build` | Chequeo de tipos y build de producción |
| `npm run api:sync` | Regenera los tipos desde `openapi.json` |

`openapi.json` es una copia del contrato de la API: actualizalo cuando la API cambie y corré `npm run api:sync`.

## Docker

```bash
docker compose up -d --build app
```

Las variables se incrustan al compilar: si las cambiás, hay que volver a construir la imagen.

## Estructura

```
src/
  api/         cliente HTTP y tipos generados
  auth/        sesión y permisos (CASL)
  components/  pantallas (App: dueño, Admin: plataforma, Landing, Login) y componentes comunes
  constants/   rutas y listas fijas
  test/        tests
```
