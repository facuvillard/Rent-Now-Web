import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "./Auth";
import { Can } from "Auth/can";
import PermissionDenied from "components/utils/PermissionDenied/PermissionDenied";

const PrivateRoute = ({ children, permiso, elemento }) => {
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (permiso && elemento) {
    return (
      <Can I={permiso} a={elemento} passThrough>
        {(allowed) => (allowed ? children : <PermissionDenied />)}
      </Can>
    );
  }

  return children;
};

export default PrivateRoute;
