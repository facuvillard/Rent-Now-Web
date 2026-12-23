# RentNow — Administración

Panel web para dueños de complejos deportivos y para la administración de la plataforma.
Todos los datos salen de [rent-now-api](https://github.com/facuvillard/rent-now-api).

## Qué hace

- **Dueño de complejo:** tres pantallas. **Agenda** (un día, una columna por cancha: reservar, turno fijo, cancelar y
  marcar pago), **Canchas** y **Mi complejo**.
- **Administrador de la plataforma:** crear y habilitar usuarios, y habilitar complejos.

Una cuenta de cliente puede iniciar sesión pero no accede al panel.

## Desarrollo

Necesitás Node 20 o superior y la API corriendo.

```bash
cp .env.example .env
npm install
npm run dev
```

La app queda en `http://localhost:3000` (tiene que estar en `CORS_ORIGINS` de la API).

| Variable | Para qué |
| --- | --- |
| `VITE_API_URL` | URL de la API, con `/api` |
| `VITE_MAP_TILES_URL` | Teselas del mapa; por defecto, OpenStreetMap ([solo poco tráfico](https://operations.osmfoundation.org/policies/tiles/)) |
| `VITE_SUPPORT_WHATSAPP` | Número para el link de soporte (opcional) |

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
  components/  pantallas (App: dueño, Admin: plataforma, Login) y componentes comunes
  constants/   rutas y listas fijas
  test/        tests
```
