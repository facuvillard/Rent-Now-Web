import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";

import Login from "./components/Login/Login";
import * as RoutesConstants from "./constants/routes";
import AuthProvider from "./Auth/Auth";
import Complejos from "./components/App/Complejos/Complejos/Complejos";
import RegistrarComplejo from "./components/App/Complejos/RegisterComplejo/RegisterComplejo";
import Users from "./components/Admin/Users/Users";
import Landing from "./components/Landing/Landing";
import RouteWithSidebar from "./components/Layout/WithSidebar/RouteWithSidebar";
import RouteWithoutSidebar from "./components/Layout/WithoutSidebar/RouteWithoutSidebar";
import { AbilityContext } from "./Auth/can";
import ability from "./Auth/ability";
import * as Breadcrumbs from "./constants/breadcrumbs";
import AdminComplejos from "./components/Admin/Complejos/Complejos";
import EditComplejos from "components/App/Complejos/EditComplejo/EditComplejos";
import HomeComplejo from "components/App/Complejos/Complejos/HomeComplejo/HomeComplejo";
import RegisterEspacios from "components/App/Espacios/RegisterEspacios";
import Espacios from "components/App/Espacios/Espacios";
import EditEspacio from "components/App/Espacios/EditEspacio/EditEspacio";
import ReservasByEspacio from "components/App/Reservas/ReservaByEspacio/ReservasByEspacio";
import Ayuda from "components/Ayuda/Ayuda";
import ReservasList from "components/App/Reservas/ListadoReservas/ReservasList";
import ReservasPendientesList from "./components/App/Reservas/ListadoReservas/ReservasPendientesList";
import RankingConcurrencia from "components/Admin/Estadisticas/RankingConcurrencia";
import ReporteConcurrencia from "components/App/Estadisticas/ReporteConcurrencia/ReporteConcurrencia";
import CurrentComplejo from "components/App/Context/ComplejoContext";
import ValoracionesList from "components/App/Valoraciones/ValoracionesList";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AbilityContext.Provider value={ability}>
          <Router>
            <CurrentComplejo>
              <Routes>
                {/* Public Routes */}
                <Route path={RoutesConstants.LANDING} element={<Landing />} />
                <Route path={RoutesConstants.LOGIN} element={<Login />} />

                {/* Admin Routes */}
                <Route
                  path={RoutesConstants.USUARIOS}
                  element={
                    <RouteWithSidebar
                      title="Usuarios"
                      element={<Users />}
                      isPrivate={true}
                      permiso="admin"
                      elemento="usuario"
                      breadcrumbs={Breadcrumbs.ADMIN_USUARIOS}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.RANKING_CONCURRENCIA}
                  element={
                    <RouteWithSidebar
                      title="Ranking Uso de Aplicación"
                      element={<RankingConcurrencia />}
                      isPrivate={true}
                      permiso="admin"
                      elemento="estadisticas"
                      breadcrumbs={Breadcrumbs.ADMIN_USUARIOS}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.ADMIN_COMPLEJOS}
                  element={
                    <RouteWithSidebar
                      title="Administrar Complejos"
                      element={<AdminComplejos />}
                      isPrivate={true}
                      permiso="admin"
                      elemento="complejo"
                      breadcrumbs={Breadcrumbs.ADMIN_COMPLEJOS}
                    />
                  }
                />

                {/* General App Routes (without sidebar) */}
                <Route
                  path={RoutesConstants.AYUDA}
                  element={
                    <RouteWithoutSidebar
                      title="Ayuda y Soporte"
                      element={<Ayuda />}
                      isPrivate={true}
                      permiso="read"
                      elemento="ayuda"
                      breadcrumbs={Breadcrumbs.APP_AYUDAS}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.REGISTRAR_COMPLEJO}
                  element={
                    <RouteWithoutSidebar
                      title="Registrar Nuevo Complejo"
                      element={<RegistrarComplejo />}
                      isPrivate={true}
                      permiso="create"
                      elemento="complejo"
                      breadcrumbs={Breadcrumbs.APP_REGISTRAR_COMPLEJO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.COMPLEJOS}
                  element={
                    <RouteWithoutSidebar
                      title="Mis Complejos Deportivos"
                      element={<Complejos />}
                      isPrivate={true}
                      permiso="read"
                      elemento="complejo"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJOS}
                    />
                  }
                />

                {/* Specific Complejo Management Routes (with sidebar) */}
                <Route
                  path={RoutesConstants.COMPLEJO}
                  element={
                    <RouteWithSidebar
                      title="Panel del Complejo"
                      element={<HomeComplejo />}
                      isPrivate={true}
                      permiso="read"
                      elemento="complejo"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.MODIFICAR_COMPLEJO}
                  element={
                    <RouteWithSidebar
                      title="Modificar Datos del Complejo"
                      element={<EditComplejos />}
                      isPrivate={true}
                      permiso="update"
                      elemento="complejo"
                      breadcrumbs={Breadcrumbs.APP_MODIFICAR_COMPLEJO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.ESPACIOS}
                  element={
                    <RouteWithSidebar
                      title="Administrar Espacios Deportivos"
                      element={<Espacios />}
                      isPrivate={true}
                      permiso="read"
                      elemento="espacio"
                      breadcrumbs={Breadcrumbs.APP_ESPACIOS}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.REGISTRAR_ESPACIO}
                  element={
                    <RouteWithSidebar
                      title="Registrar Espacio"
                      element={<RegisterEspacios />}
                      isPrivate={true}
                      permiso="create"
                      elemento="espacio"
                      breadcrumbs={Breadcrumbs.APP_REGISTRAR_ESPACIOS}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.MODIFICAR_ESPACIO}
                  element={
                    <RouteWithSidebar
                      title="Modificar Espacio"
                      element={<EditEspacio />}
                      isPrivate={true}
                      permiso="update"
                      elemento="espacio"
                      breadcrumbs={Breadcrumbs.APP_MODIFICAR_ESPACIO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.CALENDARIO}
                  element={
                    <RouteWithSidebar
                      title="Calendario de Reservas"
                      element={<ReservasByEspacio />}
                      isPrivate={true}
                      permiso="read"
                      elemento="reserva"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJO_CALENDARIO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.REPORTES_CONCURRENCIA}
                  element={
                    <RouteWithSidebar
                      title="Reporte de Concurrencia"
                      element={<ReporteConcurrencia />}
                      isPrivate={true}
                      permiso="read"
                      elemento="reporte"
                      breadcrumbs={Breadcrumbs.APP_REPORTES_CONCURRENCIA}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.LISTADO_RESERVAS}
                  element={
                    <RouteWithSidebar
                      title="Historial de Reservas"
                      element={<ReservasList />}
                      isPrivate={true}
                      permiso="read"
                      elemento="reserva"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJO_RESERVAS_LISTADO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.LISTADO_RESERVAS_PENDIENTES}
                  element={
                    <RouteWithSidebar
                      title="Reservas Pendientes de Aprobación"
                      element={<ReservasPendientesList />}
                      isPrivate={true}
                      permiso="read"
                      elemento="reserva"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJO_RESERVAS_PENDIENTES_LISTADO}
                    />
                  }
                />
                <Route
                  path={RoutesConstants.LISTADO_VALORACIONES}
                  element={
                    <RouteWithSidebar
                      title="Opiniones y Valoraciones"
                      element={<ValoracionesList />}
                      isPrivate={true}
                      permiso="read"
                      elemento="valoracion"
                      breadcrumbs={Breadcrumbs.APP_COMPLEJO_RESERVAS_PENDIENTES_LISTADO}
                    />
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </CurrentComplejo>
          </Router>
        </AbilityContext.Provider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
