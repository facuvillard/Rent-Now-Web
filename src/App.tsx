import type { ReactElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthProvider from 'auth/AuthProvider';
import type { Action, Subject } from 'auth/ability';
import * as Paths from 'constants/routes';
import PrivateRoute from 'auth/PrivateRoute';
import Layout from 'components/Layout/Layout';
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

const routes: [path: string, element: ReactElement, action: Action, subject: Subject][] = [
  [Paths.USUARIOS, <Users />, 'admin', 'usuario'],
  [Paths.ADMIN_COMPLEJOS, <AdminComplejos />, 'admin', 'complejo'],
  [Paths.REGISTRAR_COMPLEJO, <RegisterComplejo />, 'create', 'complejo'],
  [Paths.COMPLEJOS, <Complejos />, 'read', 'complejo'],
  [Paths.AGENDA, <Agenda />, 'read', 'reserva'],
  [Paths.ESPACIOS, <Espacios />, 'read', 'espacio'],
  [Paths.REGISTRAR_ESPACIO, <RegisterEspacio />, 'create', 'espacio'],
  [Paths.MODIFICAR_ESPACIO, <EditEspacio />, 'update', 'espacio'],
  [Paths.MODIFICAR_COMPLEJO, <EditComplejo />, 'update', 'complejo'],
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
            {routes.map(([path, element, action, subject]) => (
              <Route key={path} path={path} element={<PrivateRoute permission={{ action, subject }}><Layout>{element}</Layout></PrivateRoute>} />
            ))}
            <Route path="*" element={<Navigate to={Paths.LOGIN} replace />} />
          </Routes>
        </CurrentComplejo>
      </BrowserRouter>
    </AuthProvider>
  );
}
