import type { ReactElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthProvider from 'auth/AuthProvider';
import type { Action, Subject } from 'auth/ability';
import * as Paths from 'constants/routes';
import * as Crumbs from 'constants/breadcrumbs';
import Page from 'components/Layout/Page';
import CurrentComplejo from 'components/App/Context/ComplejoContext';
import Login from 'components/Login/Login';
import ResetPassword from 'components/Login/ResetPassword';
import Complejos from 'components/App/Complejos/Complejos/Complejos';
import { EditComplejo, RegisterComplejo } from 'components/App/Complejos/ComplexForm';
import Espacios from 'components/App/Espacios/Espacios';
import RegisterEspacio from 'components/App/Espacios/RegisterEspacio';
import EditEspacio from 'components/App/Espacios/EditEspacio';
import Agenda from 'components/App/Reservas/Agenda';
import Users from 'components/Admin/Users/Users';
import AdminComplejos from 'components/Admin/Complejos/Complejos';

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
  { path: Paths.ADMIN_COMPLEJOS, title: 'Complejos', element: <AdminComplejos />, can: ['admin', 'complejo'], breadcrumbs: Crumbs.ADMIN_COMPLEJOS },
  { path: Paths.REGISTRAR_COMPLEJO, title: 'Nuevo complejo', element: <RegisterComplejo />, can: ['create', 'complejo'], breadcrumbs: Crumbs.APP_REGISTRAR_COMPLEJO, sidebar: false },
  { path: Paths.COMPLEJOS, title: 'Mis complejos', element: <Complejos />, can: ['read', 'complejo'], breadcrumbs: Crumbs.APP_COMPLEJOS, sidebar: false },
  { path: Paths.AGENDA, title: 'Agenda', element: <Agenda />, can: ['read', 'reserva'], breadcrumbs: Crumbs.APP_AGENDA },
  { path: Paths.ESPACIOS, title: 'Canchas', element: <Espacios />, can: ['read', 'espacio'], breadcrumbs: Crumbs.APP_ESPACIOS },
  { path: Paths.REGISTRAR_ESPACIO, title: 'Nueva cancha', element: <RegisterEspacio />, can: ['create', 'espacio'], breadcrumbs: Crumbs.APP_REGISTRAR_ESPACIOS },
  { path: Paths.MODIFICAR_ESPACIO, title: 'Editar cancha', element: <EditEspacio />, can: ['update', 'espacio'], breadcrumbs: Crumbs.APP_MODIFICAR_ESPACIO },
  { path: Paths.MODIFICAR_COMPLEJO, title: 'Mi complejo', element: <EditComplejo />, can: ['update', 'complejo'], breadcrumbs: Crumbs.APP_MODIFICAR_COMPLEJO },
];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CurrentComplejo>
          <Routes>
            <Route path={Paths.HOME} element={<Navigate to={Paths.LOGIN} replace />} />
            <Route path={Paths.LOGIN} element={<Login />} />
            <Route path={Paths.RESET_PASSWORD} element={<ResetPassword />} />
            <Route path={Paths.COMPLEJO} element={<Navigate to="agenda" replace />} />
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
            <Route path="*" element={<Navigate to={Paths.LOGIN} replace />} />
          </Routes>
        </CurrentComplejo>
      </BrowserRouter>
    </AuthProvider>
  );
}
