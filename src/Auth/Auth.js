import React, { useState, useEffect, useCallback } from "react";
import * as ROLES from "../constants/auth/roles";
import { updatePermission } from "./ability";
import { getNotificacionesByUsuarioRealTime } from "api/usuarios";
import { getCurrentUser } from "api/auth";

export const AuthContext = React.createContext();

function mapRoleToPermissions(role) {
  if (!role) return ['default'];
  const r = String(role).toUpperCase();
  if (r === 'ADMIN' || r === 'ROLE_ADMIN_APP') return [ROLES.ADMIN_APP];
  if (r === 'OWNER' || r === 'ADMIN_COMPLEJO' || r === 'ROLE_ADMIN_COMPLEJO') return [ROLES.ADMIN_COMPLEJO];
  if (r === 'ENCARGADO_COMPLEJO' || r === 'ROLE_ENCARGADO_COMPLEJO') return [ROLES.ENCARGADO_COMPLEJO];
  return ['default'];
}

const AuthProvider = (props) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRoles, setUserRoles] = useState(['default']);
  const [notificaciones, setNotificaciones] = useState([]);
  const [pending, setPending] = useState(true);

  const syncUser = useCallback(() => {
    const user = getCurrentUser();
    const token = localStorage.getItem('token');
    if (user && token) {
      const roles = mapRoleToPermissions(user.role);
      const normalizedUser = {
        ...user,
        uid: user.id || user.uid,
        displayName: user.displayName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
        roles,
      };
      setCurrentUser(normalizedUser);
      setUserRoles(roles);
    } else {
      setCurrentUser(null);
      setUserRoles(['default']);
      setNotificaciones([]);
    }
    setPending(false);
  }, []);

  useEffect(() => {
    syncUser();

    const handleAuthChange = () => syncUser();
    window.addEventListener('auth-changed', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);

    return () => {
      window.removeEventListener('auth-changed', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, [syncUser]);

  useEffect(() => {
    if (userRoles) {
      updatePermission(userRoles);
    }
  }, [userRoles]);

  useEffect(() => {
    if (!currentUser) {
      setNotificaciones([]);
      return;
    }
    getNotificacionesByUsuarioRealTime(currentUser.uid, setNotificaciones);
  }, [currentUser]);

  if (pending) {
    return <>Cargando...</>;
  }

  return (
    <AuthContext.Provider value={{ currentUser, userRoles, notificaciones, syncUser }}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
