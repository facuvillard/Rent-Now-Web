import React, { useState, useEffect } from "react";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import MaterialTable from "material-table";
import {
  Box,
  TextField,
  InputAdornment,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import DateRangeIcon from "@mui/icons-material/DateRange";
import EditIcon from "@mui/icons-material/Edit";
import FilterListIcon from "@mui/icons-material/FilterList";
import moment from "moment";
import "moment/locale/es";
import es from "date-fns/locale/es";
import { getReservasByMonthAndYear, updateReservaStateAndPayment } from "api/reservas";
import { useParams } from "react-router-dom";
import { colorsByEstado } from "constants/reservas/constants";
import UpdateReserva from "components/App/Reservas/ReservaByEspacio/UpdateReserva";
import Dialog from "components/utils/Dialog/Dialog";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { sendEmailApi } from "api/misc";
import {
  emailReservaCancelada,
  emailReservaConfirmada,
} from "components/utils/MailsTemplate/emailTemplates";

const ReservasList = () => {
  const [reservas, setReservas] = useState([]);
  const [fecha, setFecha] = useState(moment().toDate());
  const { idComplejo } = useParams();

  const [dialogContent, setDialogContent] = useState(null);
  const [open, setOpen] = useState(false);

  const [showAlert, setShowAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});

  useEffect(() => {
    const unsubscribe = getReservasByMonthAndYear(fecha, idComplejo, setReservas);
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [fecha, idComplejo]);

  const updateDialogHandler = (reserva) => {
    setDialogContent(
      <UpdateReserva
        updateHandler={updateHandler}
        reserva={reserva}
        setOpen={setOpen}
      />
    );
    setOpen(true);
  };

  const updateHandler = async (values) => {
    const id = values.id;
    const reservaToUpdate = {
      estados: values.estados,
      estaPagado: values.estaPagado,
    };
    try {
      const response = await updateReservaStateAndPayment(reservaToUpdate, id);
      const estado =
        reservaToUpdate.estados && reservaToUpdate.estados.length > 0
          ? reservaToUpdate.estados[reservaToUpdate.estados.length - 1].estado
          : "";

      if (response.status === "OK") {
        if (estado === "CANCELADA" && values.emailCliente) {
          sendEmailApi({
            destinatario: values.emailCliente,
            asunto: "CANCELACIÓN DE RESERVA",
            contenido: emailReservaCancelada(values),
            adjuntos: null,
          });
        } else if (estado === "CONFIRMADA" && values.emailCliente) {
          sendEmailApi({
            destinatario: values.emailCliente,
            asunto: "CONFIRMACIÓN DE RESERVA",
            contenido: emailReservaConfirmada(values),
            adjuntos: null,
          });
        }
        setAlertProps({
          type: "success",
          text: response.message || "Reserva actualizada con éxito",
        });
      } else {
        setAlertProps({
          type: "error",
          text: response.message || "Error al actualizar la reserva",
        });
      }
    } catch (err) {
      setAlertProps({
        type: "error",
        text: err.message || "Error inesperado",
      });
    } finally {
      setShowAlert(true);
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      {/* Filters card */}
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 2.5 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={6}>
              <Box display="flex" alignItems="center" gap={1}>
                <FilterListIcon color="primary" />
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    Filtro por Mes y Año
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Selecciona el período para consultar el historial de reservas
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Datepicker
                selected={fecha}
                onChange={(date) => setFecha(date)}
                dateFormat="MM/yyyy"
                locale={es}
                showMonthYearPicker
                customInput={
                  <TextField
                    label="Mes y Año"
                    fullWidth
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="start">
                          <DateRangeIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                }
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table */}
      <MaterialTable
        title="Historial de Reservas"
        data={reservas}
        columns={[
          {
            title: "ESPACIO",
            field: "espacio.descripcion",
            render: (rowData) => (
              <Typography variant="body2" fontWeight={600}>
                {rowData.espacio?.descripcion || "-"}
              </Typography>
            ),
          },
          {
            title: "FECHA INICIO",
            field: "fechaInicioString",
            render: (rowData) =>
              rowData.fechaInicioString
                ? moment(rowData.fechaInicioString).format("DD/MM/YYYY HH:mm")
                : "-",
          },
          {
            title: "FECHA FIN",
            field: "fechaFinString",
            render: (rowData) =>
              rowData.fechaFinString
                ? moment(rowData.fechaFinString).format("DD/MM/YYYY HH:mm")
                : "-",
          },
          {
            title: "ESTADO",
            field: "estado",
            render: (rowData) => {
              const est = rowData.estado || "CONFIRMADA";
              return (
                <Chip
                  label={est}
                  size="small"
                  sx={{
                    backgroundColor: colorsByEstado[est] || "#3B82F6",
                    color: "#FFFFFF",
                    fontWeight: 600,
                  }}
                />
              );
            },
          },
          {
            title: "CLIENTE",
            render: (rowData) =>
              `${rowData.cliente?.apellido || ""}, ${rowData.cliente?.nombre || ""}`,
          },
          {
            title: "TELÉFONO",
            render: (rowData) =>
              rowData.cliente?.celular || rowData.cliente?.numTelefono || "-",
          },
          {
            title: "CANAL",
            field: "reservaApp",
            render: (rowData) =>
              rowData.reservaApp ? (
                <Chip label="APP" color="primary" size="small" sx={{ fontWeight: 600 }} />
              ) : (
                <Chip label="WEB" variant="outlined" size="small" />
              ),
          },
        ]}
        actions={[
          {
            icon: "edit",
            tooltip: "Modificar Reserva",
            onClick: (event, rowData) => updateDialogHandler(rowData),
          },
        ]}
        options={{
          pageSize: 10,
          exportButton: true,
        }}
      />

      <Dialog title="Modificar Reserva" open={open} setOpen={setOpen} size="md">
        {dialogContent}
      </Dialog>

      <AlertCustom
        type={alertProps.type}
        text={alertProps.text}
        open={showAlert}
        setOpen={setShowAlert}
      />
    </Box>
  );
};

export default ReservasList;
