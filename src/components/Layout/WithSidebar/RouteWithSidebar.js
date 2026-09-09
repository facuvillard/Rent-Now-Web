import React from "react";
import LayoutWithSidebar from "./LayoutWithSidebar";
import PrivateRoute from "../../../Auth/PrivateRoute";

export default function RouteWithSidebar({
  element,
  title,
  breadcrumbs,
  isPrivate,
  permiso,
  elemento,
}) {
  const content = (
    <LayoutWithSidebar title={title} breadcrumbs={breadcrumbs}>
      {element}
    </LayoutWithSidebar>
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
