import React from "react";
import LayoutWithoutSidebar from "./LayoutWithoutSidebar";
import PrivateRoute from "../../../Auth/PrivateRoute";

export default function RouteWithoutSidebar({
  element,
  title,
  breadcrumbs,
  isPrivate,
  permiso,
  elemento,
}) {
  const content = (
    <LayoutWithoutSidebar title={title} breadcrumbs={breadcrumbs}>
      {element}
    </LayoutWithoutSidebar>
  );

  if (isPrivate) {
    return (
      <PrivateRoute permiso={permiso} elemento={elemento}>
        {content}
      </PrivateRoute>
    );
  }

  return content;
}
