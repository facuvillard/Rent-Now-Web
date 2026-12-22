import React, { useState, useEffect } from "react";
import MaterialTable from "material-table";
import { getComplejosApi } from "./../../../api/complejos";
import AlertCustom from "../../utils/AlertCustom/AlertCustom";
import Dialog from "../../utils/Dialog/Dialog";
import {
  Switch,
  Drawer,
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EnableComplejo from "./EnableComplejo";
import ViewComplejo from "./ViewComplejo";
import moment from "moment";

export default function AdminComplejos() {
  const [reload, setReload] = useState(false);
  const [complejos, setComplejos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");

  const [open, setOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogContent, setDialogContent] = useState(null);
  const [dialogSize, setDialogSize] = useState("sm");

  const [openDrawer, setOpenDrawer] = useState(false);
  const [drawerContent, setDrawerContent] = useState("");

  useEffect(() => {
    setIsLoading(true);
    getComplejosApi().then((response) => {
      if (response.status === "OK") {
        setComplejos(response.data || []);
      }
      setIsLoading(false);
      setReload(false);
    });
  }, [reload]);

  const handleHabilitar = (complejo) => {
    const accion = !complejo.habilitado ? "habilitar" : "deshabilitar";
    setDialogTitle(`¿Estás seguro de que deseas ${accion} el complejo "${complejo.nombre}"?`);
    setDialogContent(
      <EnableComplejo
        setOpen={setOpen}
        setReload={setReload}
        setAlertCustomText={setAlertCustomText}
        setAlertCustomOpen={setAlertCustomOpen}
        setAlertCustomType={setAlertCustomType}
        complejo={complejo}
      />
    );
    setDialogSize("sm");
    setOpen(true);
  };

  const viewComplejoDialog = (complejo) => {
    setDialogTitle(`Complejo Deportivo: ${complejo.nombre}`);
    setDialogContent(
      <ViewComplejo
        complejo={complejo}
        setOpenDrawer={setOpenDrawer}
        setDrawerContent={setDrawerContent}
      />
    );
    setDialogSize("md");
    setOpen(true);
  };

  return (
    <Box sx={{ py: 2 }}>
      <MaterialTable
        isLoading={isLoading}
        title="Gestión de Complejos Deportivos"
        columns={[
          {
            title: "NOMBRE",
            field: "nombre",
            render: (rowData) => (
              <Typography variant="body2" fontWeight={600}>
                {rowData.nombre}
              </Typography>
            ),
          },
          {
            title: "ADMINISTRADOR / DUEÑO",
            render: (rowData) =>
              rowData.usuarios && rowData.usuarios.length > 0
                ? rowData.usuarios[0].nombre
                : "Sin asignar",
          },
          {
            title: "FECHA ALTA",
            field: "fechaAlta",
            render: (rowData) =>
              rowData.fechaAlta
                ? moment(rowData.fechaAlta.toDate ? rowData.fechaAlta.toDate() : rowData.fechaAlta).format("DD/MM/YYYY")
                : "-",
          },
          {
            title: "HABILITADO",
            field: "habilitado",
            render: (rowData) =>
              rowData.habilitado ? (
                <Chip label="ACTIVO" color="success" size="small" sx={{ fontWeight: 600 }} />
              ) : (
                <Chip label="INACTIVO" color="default" size="small" />
              ),
          },
        ]}
        data={complejos}
        actions={[
          {
            icon: "visibility",
            tooltip: "Ver detalles del complejo",
            onClick: (event, row) => viewComplejoDialog(row),
          },
          (rowData) => ({
            icon: () => (
              <Switch
                color="primary"
                checked={Boolean(rowData.habilitado)}
                onChange={() => handleHabilitar(rowData)}
              />
            ),
            tooltip: rowData.habilitado ? "Deshabilitar" : "Habilitar",
          }),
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

      <Drawer
        open={openDrawer}
        anchor="bottom"
        onClose={() => setOpenDrawer(false)}
        PaperProps={{ sx: { maxHeight: "70vh", p: 3 } }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
