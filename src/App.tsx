import type { ReactElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthProvider from 'auth/AuthProvider';
import type { Action, Subject } from 'auth/ability';
import * as Paths from 'constants/routes';
import * as Crumbs from 'constants/breadcrumbs';
import Page from 'components/Layout/Page';
import CurrentComplejo from 'components/App/Context/ComplejoContext';
import Landing from 'components/Landing/Landing';
import Login from 'components/Login/Login';
import ResetPassword from 'components/Login/ResetPassword';
import Ayuda from 'components/Ayuda/Ayuda';
import Complejos from 'components/App/Complejos/Complejos/Complejos';
import HomeComplejo from 'components/App/Complejos/Complejos/HomeComplejo/HomeComplejo';
import RegisterComplejo from 'components/App/Complejos/RegisterComplejo/RegisterComplejo';
import EditComplejo from 'components/App/Complejos/EditComplejo/EditComplejo';
import Espacios from 'components/App/Espacios/Espacios';
import RegisterEspacio from 'components/App/Espacios/RegisterEspacio';
import EditEspacio from 'components/App/Espacios/EditEspacio';
import Calendario from 'components/App/Reservas/ReservasByEspacio';
import ReservasList from 'components/App/Reservas/ReservasList';
import ReservasPendientes from 'components/App/Reservas/ReservasPendientesList';
import ReporteConcurrencia from 'components/App/Estadisticas/ReporteConcurrencia';
import Valoraciones from 'components/App/Valoraciones/ValoracionesList';
import Users from 'components/Admin/Users/Users';
import AdminComplejos from 'components/Admin/Complejos/Complejos';
import Ranking from 'components/Admin/Estadisticas/RankingConcurrencia';

interface AppRoute {
  path: string;
  title: string;
  element: ReactElement;
  can: [Action, Subject];
  breadcrumbs: Crumbs.Breadcrumb[];
  sidebar?: boolean;
}

const routes: AppRoute[] = [
  { path: Paths.USUARIOS, title: 'Usuarios', element: <Users />, can: ['admin', 'usuario'], breadcrumbs: Crumbs.ADMIN_USUARIOS },
  { path: Paths.RANKING_CONCURRENCIA, title: 'Ranking Uso de Aplicación', element: <Ranking />, can: ['admin', 'estadisticas'], breadcrumbs: Crumbs.ADMIN_ESTADISTICAS },
  { path: Paths.ADMIN_COMPLEJOS, title: 'Administrar Complejos', element: <AdminComplejos />, can: ['admin', 'complejo'], breadcrumbs: Crumbs.ADMIN_COMPLEJOS },
  { path: Paths.AYUDA, title: 'Ayuda y Soporte', element: <Ayuda />, can: ['read', 'ayuda'], breadcrumbs: Crumbs.APP_AYUDAS, sidebar: false },
  { path: Paths.REGISTRAR_COMPLEJO, title: 'Registrar Nuevo Complejo', element: <RegisterComplejo />, can: ['create', 'complejo'], breadcrumbs: Crumbs.APP_REGISTRAR_COMPLEJO, sidebar: false },
  { path: Paths.COMPLEJOS, title: 'Mis Complejos Deportivos', element: <Complejos />, can: ['read', 'complejo'], breadcrumbs: Crumbs.APP_COMPLEJOS, sidebar: false },
  { path: Paths.COMPLEJO, title: 'Panel del Complejo', element: <HomeComplejo />, can: ['read', 'complejo'], breadcrumbs: Crumbs.APP_COMPLEJO },
  { path: Paths.MODIFICAR_COMPLEJO, title: 'Modificar Datos del Complejo', element: <EditComplejo />, can: ['update', 'complejo'], breadcrumbs: Crumbs.APP_MODIFICAR_COMPLEJO },
  { path: Paths.ESPACIOS, title: 'Administrar Espacios Deportivos', element: <Espacios />, can: ['read', 'espacio'], breadcrumbs: Crumbs.APP_ESPACIOS },
  { path: Paths.REGISTRAR_ESPACIO, title: 'Registrar Espacio', element: <RegisterEspacio />, can: ['create', 'espacio'], breadcrumbs: Crumbs.APP_REGISTRAR_ESPACIOS },
  { path: Paths.MODIFICAR_ESPACIO, title: 'Modificar Espacio', element: <EditEspacio />, can: ['update', 'espacio'], breadcrumbs: Crumbs.APP_MODIFICAR_ESPACIO },
  { path: Paths.CALENDARIO, title: 'Calendario de Reservas', element: <Calendario />, can: ['read', 'reserva'], breadcrumbs: Crumbs.APP_COMPLEJO_CALENDARIO },
  { path: Paths.REPORTES_CONCURRENCIA, title: 'Reporte de Concurrencia', element: <ReporteConcurrencia />, can: ['read', 'reporte'], breadcrumbs: Crumbs.APP_REPORTES_CONCURRENCIA },
  { path: Paths.LISTADO_RESERVAS, title: 'Historial de Reservas', element: <ReservasList />, can: ['read', 'reserva'], breadcrumbs: Crumbs.APP_COMPLEJO_RESERVAS_LISTADO },
  { path: Paths.LISTADO_RESERVAS_PENDIENTES, title: 'Reservas Pendientes de Aprobación', element: <ReservasPendientes />, can: ['read', 'reserva'], breadcrumbs: Crumbs.APP_COMPLEJO_RESERVAS_PENDIENTES_LISTADO },
  { path: Paths.LISTADO_VALORACIONES, title: 'Opiniones y Valoraciones', element: <Valoraciones />, can: ['read', 'valoracion'], breadcrumbs: Crumbs.APP_COMPLEJO_VALORACIONES_LISTADO },
];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CurrentComplejo>
          <Routes>
            <Route path={Paths.LANDING} element={<Landing />} />
            <Route path={Paths.LOGIN} element={<Login />} />
            <Route path={Paths.RESET_PASSWORD} element={<ResetPassword />} />
            {routes.map(({ path, title, element, can: [action, subject], breadcrumbs, sidebar }) => (
              <Route
                key={path}
                path={path}
                element={
                  <Page title={title} breadcrumbs={breadcrumbs} permission={{ action, subject }} sidebar={sidebar}>
                    {element}
                  </Page>
                }
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CurrentComplejo>
      </BrowserRouter>
    </AuthProvider>
  );
}
