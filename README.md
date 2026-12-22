# ⚽ RentNow Web — Sistema de Gestión Integral para Complejos Deportivos

![RentNow Banner](src/assets/img/logos/rentnow-letra.png)

Plataforma web moderna y de alto rendimiento diseñada para la administración integral de predios deportivos, complejos de canchas (Fútbol 5/7/11, Pádel, Tenis, Básquet, etc.), gestión de turnos en tiempo real, análisis de concurrencia y control de reservas.

---

## 🚀 Resumen del Refactor (v2.0)

Este proyecto fue sometido a una reingeniería completa de arquitectura, dependencias y experiencia de usuario (UX/UI):
- **Migración a React 18 & Vite 5**: Eliminación de Create React App y `node-sass`; arranque ultrarrápido en menos de 300 ms y compilación optimizada en ~5 s con *chunk splitting* para React, MUI y Firebase.
- **Modernización Completa de UI (MUI 5)**: Migración total desde `@material-ui/core` (v4) a `@mui/material` (v5), paleta de colores deportiva unificada (Ámbar / Slate / Esmeralda), componentes responsivos, estados de carga y transiciones fluidas.
- **Reemplazo de Bibliotecas Obsoletas**:
  - `material-table` desactualizado reemplazado por un componente personalizado y moderno `DataTable.jsx` (búsqueda instantánea, paginación, exportación CSV, paneles de detalle y acciones por fila).
  - Carruseles obsoletos incompatibles con React 18 (`@brainhubeu/react-carousel`, `react-filepond`) reemplazados por galerías responsivas y un cargador de imágenes nativo con arrastrar y soltar (drag & drop) directo a Firebase Storage.
  - Horarios de atención: reemplazo del selector rígido por un **Editor Semanal Intuitivo** (`WeeklyScheduleEditor.jsx`) de lunes a domingo y feriados con franjas de 30 minutos y conmutador abierto/cerrado.
- **React Router v6**: Enrutamiento declarativo mediante `<Routes>`, `<Route element={...}>`, `useNavigate()`, `useParams()`, y guardias de seguridad `PrivateRoute`.
- **Migración de Backend a Java 21 + Spring Boot 3 + PostgreSQL**:
  - Sustitución de Firebase Firestore por un backend robusto en Spring Boot 3.3 con Spring Data JPA y PostgreSQL 16.
  - Autenticación mediante tokens JWT sin estado (stateless) y sincronización con `localStorage` y eventos de sesión.
  - Nueva capa de API REST en inglés (`src/api/client.js`, `complexes.js`, `spaces.js`, `bookings.js`, `users.js`, `reviews.js`) manteniendo compatibilidad con las vistas existentes mediante fachadas.
- **Soporte Docker Multi-Stage**: Entorno de producción en contenedor Nginx Alpine ultraligero con compresión Gzip, cabeceras de seguridad y fallback de SPA, además de servicio de desarrollo con recarga en vivo (hot reload).
- **Corrección de Errores Latentes de API**: Corrección de fugas de suscripción en `onSnapshot` de Firestore, comparaciones de fechas con `Timestamp`, y validación de tipos.


---

## 🌟 Funcionalidades Principales

### 🏟️ 1. Gestión de Complejos Deportivos
- **Alta Guiada por Pasos (Stepper)**: Registro guiado en 4 pasos: Datos Básicos, Redes Sociales, Ubicación geográfica en Google Maps con geocodificación inversa, Horarios de atención y Carga de fotos.
- **Panel de Complejo (Dashboard)**: Métricas clave (KPIs) de reservas concretadas vs. inconclusas, filtros temporales (1 mes, 3 meses, 1 año), y gráficos comparativos de reservas por cancha y canal (App Móvil vs. Web).
- **Edición Modular (Acordeones)**: Modificación independiente de datos de contacto, redes, mapa interactivo, reglas de antelación de reservas y solicitud de baja del complejo.

### 🥅 2. Administración de Espacios y Canchas
- Catálogo de canchas con especificación de deporte (Fútbol, Pádel, Tenis, etc.), tipo de superficie/piso (Sintético, Cemento, Parquet, Césped), infraestructura (Techada, Descubierta), capacidad de jugadores y precio por turno.
- Galería multimedia por cancha con carga y eliminación de imágenes.
- Habilitación e inhabilitación inmediata de canchas por mantenimiento.

### 📅 3. Calendario Interactivo y Reservas
- **Calendario Semanal / Diario / Mensual**: Integración de `react-big-calendar` con vista sincronizada en tiempo real mediante Firestore.
- **Códigos de Estado Visuales**: Identificación inmediata por color (*Confirmada*, *En Horario*, *En Curso*, *Finalizada*, *Cancelada*, *Sin Concurrencia*).
- **Acción "Iniciar Turno"**: Botón directo en eventos para pasar turnos puntuales a estado "En Curso" cuando el equipo entra a la cancha.
- **Registro de Turnos Presenciales / Telefónicos**: Creación rápida de reservas asociadas a clientes existentes (búsqueda instantánea por teléfono) o registro inmediato de nuevos clientes.
- **Cálculo Automático**: Determinación automática de duración y monto total según la tarifa horaria del espacio.

### ⏳ 4. Aprobación de Reservas de la App Móvil
- Bandeja de entrada de reservas pendientes originadas desde la aplicación móvil.
- **Historial de Asistencia**: Indicador contextual de concurrencia histórica del cliente (ej. *"8 de 10 turnos asistidos"* o *"1ra reserva del cliente"*) para evitar cancelaciones de último momento.
- Aprobación o rechazo con 1 click y notificación automática por email al usuario.

### 📊 5. Reportes de Concurrencia y Estadísticas
- **Mapa de Calor (HeatMap)**: Matriz de concurrencia cruzando días de la semana (Lunes a Domingo) con deportes/canchas.
- **Desglose por Franja Horaria**: Al hacer click en cualquier día, se proyecta la concurrencia discriminada en *Mañana*, *Siesta*, *Tarde* y *Noche*.
- Filtros por rango de meses para toma de decisiones sobre promociones y tarifas dinámicas.

### ⭐ 6. Opiniones y Valoraciones
- Listado de reseñas dejadas por jugadores tras completar sus turnos.
- Puntuación promedio con estrellas y visor de comentarios cualitativos.

### 🛡️ 7. Panel de Superadministrador (Admin Plataforma)
- **Gestión de Complejos**: Verificación de predios, visualización de datos de dueños y conmutador para habilitar/deshabilitar la operación de complejos en la plataforma.
- **Gestión de Usuarios y Roles**: Alta, edición y revocación de permisos para administradores de complejos y operadores.
- **Ranking Global**: Tabla y gráfico de complejos con mayor concurrencia de reservas en la plataforma.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend Core** | React 18.3.1, React DOM 18.3.1, Vite 5.4.3 |
| **Enrutamiento** | React Router DOM 6.26.2 |
| **Diseño y UI** | Material-UI v5 (`@mui/material`, `@mui/icons-material`), Emotion |
| **Control de Acceso (RBAC)** | CASL (`@casl/ability` 6.7.1, `@casl/react` 5.0.1) |
| **Backend & Base de Datos** | Google Firebase 10.13.1 (Firestore, Auth, Storage, Functions) |
| **Formularios & Validación** | Formik 2.4.6, Yup 1.4.0 |
| **Gráficos & Visualizaciones** | Nivo 0.87.0 (`@nivo/core`, `@nivo/bar`, `@nivo/pie`, `@nivo/heatmap`) |
| **Calendario & Fechas** | React Big Calendar 1.13.0, Moment.js 2.30.1, date-fns |
| **Mapas & Geolocalización** | `@react-google-maps/api` 2.19.3, `geofire-common` |
| **Contenedorización & Servidor** | Docker, Docker Compose, Nginx Alpine |

---

## 📁 Estructura del Proyecto

```
Rent-Now-Web/
├── .dockerignore
├── .gitignore
├── docker-compose.yml          # Configuración multi-servicio (app prod & app-dev)
├── Dockerfile                  # Multi-stage build (Node 20 Builder -> Nginx Runner)
├── nginx.conf                  # Servidor de producción SPA con gzip y headers de seguridad
├── package.json                # Dependencias modernizadas (React 18 + Vite 5 + MUI 5)
├── vite.config.js              # Configuración Vite con alias de importación y chunk splitting
├── index.html                  # Entrada SPA principal con fuentes Inter y Raleway
├── src/
│   ├── index.js                # Montaje de React 18 (createRoot) y ThemeProvider
│   ├── App.js                  # Árbol de rutas React Router v6 y Providers
│   ├── theme.js                # Paleta de colores unificada y tipografía MUI 5
│   ├── firebase.js             # Inicialización y exports de Firebase v10
│   ├── api/                    # Capa de servicios y llamadas a Firebase / Cloud Functions
│   │   ├── auth.js             # Autenticación, login, logout y reseteo de contraseña
│   │   ├── complejos.js        # CRUD y habilitación de complejos
│   │   ├── espacios.js         # CRUD de canchas y espacios deportivos
│   │   ├── reservas.js         # Gestión de turnos, filtros y listeners en tiempo real
│   │   ├── estadisticas.js     # Agregaciones de datos y rankings
│   │   ├── usuarios.js         # Administración de usuarios y notificaciones
│   │   └── geoApi.js           # Provincias y localidades argentinas
│   ├── Auth/                   # Contexto de autenticación, sesión y reglas CASL
│   │   ├── Auth.js             # AuthProvider y observer de sesión
│   │   ├── ability.js          # Definición de habilidades según rol
│   │   ├── can.js              # Componente <Can> de CASL
│   │   └── PrivateRoute.js     # Guard de rutas protegidas
│   ├── components/
│   │   ├── Admin/              # Vistas de superadministrador (Complejos, Usuarios, Ranking)
│   │   ├── App/
│   │   │   ├── Complejos/      # Catálogo de complejos, alta asistida, panel home y edición
│   │   │   ├── Espacios/       # Canchas: listado, creación, edición de datos y fotos
│   │   │   ├── Reservas/       # Calendario interactivo, alta de turnos, listados históricos y pendientes
│   │   │   ├── Estadisticas/   # Mapa de calor de concurrencia y gráficos por franja
│   │   │   ├── Valoraciones/   # Reseñas y calificaciones de usuarios
│   │   │   └── Context/        # ComplejoContext para retener el complejo seleccionado
│   │   ├── Ayuda/              # Formulario de soporte y mesa de ayuda
│   │   ├── Landing/            # Página pública de inicio, características, testimonios y contacto
│   │   ├── Layout/             # Barras de navegación superior, lateral (Sidebar) y layouts
│   │   ├── Login/              # Pantalla de acceso con diseño dividido y recuperación de clave
│   │   └── utils/              # Componentes comunes (DataTable, ScheduleEditor, Tarjetas, Modales)
│   └── constants/              # Constantes de roles, rutas, colores y tipos de cancha
```

---

## 💻 Instalación y Ejecución Local

### Prerrequisitos
- **Node.js**: Versión 18.x o superior (Probado en Node v20 y v22).
- **npm**: Versión 9.x o superior.

### 1. Clonar el Repositorio y cambiar a la rama refactorizada
```bash
git clone https://github.com/facuvillard/Rent-Now-Web.git
cd Rent-Now-Web
git checkout feature/full-refactor
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Ejecutar en Modo Desarrollo
Inicia el servidor de desarrollo Vite con Hot Module Replacement (HMR):
```bash
npm run dev
```
La aplicación estará disponible de forma inmediata en:
👉 **`http://localhost:3000`**

### 4. Compilar para Producción
Para generar el bundle optimizado y minificado:
```bash
npm run build
```
Los archivos compilados se ubicarán en la carpeta `dist/`. Puedes previsualizar el build de producción localmente ejecutando:
```bash
npm run preview
```

---

## 🐳 Ejecución con Docker

La aplicación está 100% contenerizada con dos modalidades según la necesidad.

### Opción A: Contenedor de Producción (Recomendado)
Compila la aplicación en un entorno Node 20 aislado y la sirve a través de **Nginx Alpine** de alto rendimiento:

```bash
# Construir y levantar con Docker Compose
docker compose up -d app
```
O de forma directa con Docker CLI:
```bash
docker build -t rentnow-web:latest .
docker run -d -p 3000:80 --name rentnow-app rentnow-web:latest
```

Acceso:
- 🌐 **Aplicación Web**: [http://localhost:3000](http://localhost:3000)
- 💓 **Healthcheck de Nginx**: [http://localhost:3000/health](http://localhost:3000/health)

### Opción B: Contenedor de Desarrollo (Hot-Reload)
Permite programar dentro de un contenedor Docker montando el código fuente con recarga en vivo:

```bash
docker compose up app-dev
```
Acceso:
- 🌐 **Entorno Dev**: [http://localhost:5173](http://localhost:5173)

### Detener los Contenedores
```bash
docker compose down
```

---

## 🔐 Roles y Permisos (RBAC con CASL)

El sistema implementa control de acceso basado en habilidades según el rol asignado en Firebase:

| Rol | Alcance y Permisos |
| :--- | :--- |
| **`ADMIN_APP`** | **Superadministrador de la Plataforma**<br>• Habilitar / deshabilitar complejos en el sistema global.<br>• Crear, modificar y dar de baja usuarios y asignar roles.<br>• Consultar el ranking global de concurrencia y uso de la app. |
| **`ADMIN_COMPLEJO`** | **Dueño / Administrador del Complejo Deportivo**<br>• Administrar sus propios complejos y editar datos/ubicación.<br>• Crear y tarifar canchas/espacios deportivos.<br>• Gestionar el calendario en tiempo real y turnos fijos.<br>• Aprobar o cancelar reservas solicitadas desde la App Móvil.<br>• Consultar reportes de concurrencia por deporte y franja horaria.<br>• Ver las valoraciones y reseñas de sus clientes. |

---

## 📄 Licencia

Este proyecto es propiedad de RentNow. Todos los derechos reservados.
