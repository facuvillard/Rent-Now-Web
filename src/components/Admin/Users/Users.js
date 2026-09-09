import React, { useState, useEffect } from "react";
import MaterialTable from "material-table";
import Dialog from "../../utils/Dialog/Dialog";
import RegisterUserForm from "./RegisterUserForm";
import EditUserForm from "./EditUserForm";
import ViewUser from "./ViewUser";
import DeleteUser from "./DeleteUser";
import { getUsersApi } from "../../../api/usuarios";
import AlertCustom from "../../utils/AlertCustom/AlertCustom";
import { Box, Typography, Chip } from "@mui/material";

export default function Users() {
  const [reload, setReload] = useState(false);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");

  const [open, setOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogContent, setDialogContent] = useState(null);
  const [dialogSize, setDialogSize] = useState("sm");

  useEffect(() => {
    setIsLoading(true);
    getUsersApi().then((response) => {
      if (response.status === "OK") {
        setUsers(response.data || []);
      }
      setIsLoading(false);
      setReload(false);
    });
  }, [reload]);

  const addUserDialog = () => {
    setDialogTitle("Nuevo Usuario Administrador");
    setDialogContent(
      <RegisterUserForm
        setOpen={setOpen}
        setReload={setReload}
        setAlertCustomOpen={setAlertCustomOpen}
        setAlertCustomType={setAlertCustomType}
        setAlertCustomText={setAlertCustomText}
      />
    );
    setDialogSize("md");
    setOpen(true);
  };

  const editUserDialog = (user) => {
    const { id, ...rest } = user;
    setDialogTitle(`Editar Usuario: ${user.nombres} ${user.apellidos}`);
    setDialogContent(
      <EditUserForm
        setOpen={setOpen}
        user={rest}
        userId={id}
        setReload={setReload}
        setAlertCustomOpen={setAlertCustomOpen}
        setAlertCustomType={setAlertCustomType}
        setAlertCustomText={setAlertCustomText}
      />
    );
    setDialogSize("md");
    setOpen(true);
  };

  const viewUserDialog = (user) => {
    setDialogTitle(`Usuario: ${user.nombres} ${user.apellidos}`);
    setDialogContent(<ViewUser user={user} />);
    setDialogSize("sm");
    setOpen(true);
  };

  const deleteUserDialog = (user) => {
    setDialogTitle(`Eliminar Usuario: ${user.nombres} ${user.apellidos}`);
    setDialogContent(
      <DeleteUser
        setOpen={setOpen}
        userId={user.id}
        setReload={setReload}
        setAlertCustomOpen={setAlertCustomOpen}
        setAlertCustomType={setAlertCustomType}
        setAlertCustomText={setAlertCustomText}
      />
    );
    setDialogSize("sm");
    setOpen(true);
  };

  return (
    <Box sx={{ py: 2 }}>
      <MaterialTable
        isLoading={isLoading}
        title="Gestión de Usuarios y Roles"
        columns={[
          {
            title: "NOMBRES",
            field: "nombres",
            render: (rowData) => (
              <Typography variant="body2" fontWeight={600}>
                {rowData.nombres}
              </Typography>
            ),
          },
          { title: "APELLIDOS", field: "apellidos" },
          { title: "EMAIL", field: "email" },
          {
            title: "ROL",
            render: (rowData) => (
              <Chip
                label={rowData.roles?.[0] || "Usuario"}
                color={rowData.roles?.includes("ADMIN_APP") ? "primary" : "default"}
                size="small"
                sx={{ fontWeight: 600 }}
              />
            ),
          },
          { title: "PROVINCIA", field: "provincia" },
        ]}
        data={users}
        actions={[
          {
            icon: "add",
            tooltip: "Agregar Usuario",
            isFreeAction: true,
            onClick: addUserDialog,
          },
          {
            icon: "visibility",
            tooltip: "Ver Usuario",
            onClick: (event, row) => viewUserDialog(row),
          },
          {
            icon: "edit",
            tooltip: "Editar Usuario",
            onClick: (event, row) => editUserDialog(row),
          },
          {
            icon: "delete",
            tooltip: "Eliminar Usuario",
            onClick: (event, row) => deleteUserDialog(row),
          },
        ]}
        options={{
          pageSize: 10,
          exportButton: true,
        }}
      />

      <Dialog
        title={dialogTitle}
        open={open}
        setOpen={setOpen}
        size={dialogSize}
      >
        {dialogContent}
      </Dialog>

      <AlertCustom
        type={alertCustomType}
        text={alertCustomText}
        open={alertCustomOpen}
        setOpen={setAlertCustomOpen}
      />
    </Box>
  );
}
