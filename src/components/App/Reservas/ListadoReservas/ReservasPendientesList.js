import React, { useEffect, useState } from "react";
import firebase from "firebase/compat/app";
import MaterialTable from "material-table";
import moment from "moment";
import { useParams } from "react-router-dom";
import {
  getAllReservasPendientesByIdComplejo,
  updateReservaStateAndPayment,
} from "api/reservas";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import {
  Box,
  Popover,
  IconButton,
  Typography,
  Chip,
  Stack,
  Tooltip,
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const ReservasPendientesList = () => {
  const [reservas, setReservas] = useState([]);
  const [refresh, setRefresh] = useState(true);
  const [openAlert, setOpenAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});
  const [loading, setLoading] = useState(false);
  const { idComplejo } = useParams();
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    if (refresh) {
      getAllReservasPendientesByIdComplejo(idComplejo).then((response) => {
        if (response.status === "OK") {
          setReservas(response.data || []);
        }
        setRefresh(false);
      });
    }
  }, [refresh, idComplejo]);

  const onCancelClick = async (event, rowData) => {
    setLoading(true);
    const fechaActualizacion = firebase.firestore.Timestamp.fromDate(moment().toDate());
    const estados = [...(rowData.estados || [])];
    estados.push({
      estado: "CANCELADA",
      fecha: fechaActualizacion,
      motivo: "El administrador del complejo ha rechazado la reserva.",
    });

    const reservaToUpdate = {
      estadoActual: "CANCELADA",
      estados: estados,
    };

    try {
      const response = await updateReservaStateAndPayment(reservaToUpdate, rowData.id);
      if (response.status === "OK") {
        setAlertProps({
          type: "success",
          text: "Reserva rechazada y cancelada con éxito.",
        });
      } else {
        setAlertProps({
          type: "error",
          text: "Error al cancelar la reserva: " + response.message,
        });
      }
    } catch (err) {
      setAlertProps({ type: "error", text: err.message });
    } finally {
      setOpenAlert(true);
      setRefresh(true);
      setLoading(false);
    }
  };

  const onConfirmClick = async (event, rowData) => {
    setLoading(true);
    const fechaActualizacion = firebase.firestore.Timestamp.fromDate(moment().toDate());
    const estados = [...(rowData.estados || [])];
    estados.push({
      estado: "CONFIRMADA",
      fecha: fechaActualizacion,
      motivo: "El administrador del complejo ha confirmado la reserva.",
    });

    const reservaToUpdate = {
      estadoActual: "CONFIRMADA",
      estados: estados,
    };

    try {
      const response = await updateReservaStateAndPayment(reservaToUpdate, rowData.id);
      if (response.status === "OK") {
        setAlertProps({
          type: "success",
          text: "¡Reserva confirmada con éxito!",
        });
      } else {
        setAlertProps({
          type: "error",
          text: "Error al confirmar la reserva: " + response.message,
        });
      }
    } catch (err) {
      setAlertProps({ type: "error", text: err.message });
    } finally {
      setOpenAlert(true);
      setRefresh(true);
      setLoading(false);
    }
  };

  const handleHelpClick = (event) => setAnchorEl(event.currentTarget);
  const handleHelpClose = () => setAnchorEl(null);
  const helpOpen = Boolean(anchorEl);

  const customInfoAsistenciaCliente = (creadas, sinConcurrencia) => {
    const cantCreadas = creadas || 0;
    const cantSin = sinConcurrencia || 0;
    const asistidas = Math.max(0, cantCreadas - cantSin);

    return (
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="body2" fontWeight={600}>
          {cantCreadas > 0
            ? `${asistidas} de ${cantCreadas} turnos`
            : "1ra reserva del cliente"}
        </Typography>
        <IconButton size="small" onClick={handleHelpClick} color="inherit">
          <HelpOutlineIcon fontSize="inherit" />
        </IconButton>
      </Stack>
    );
  };

  return (
    <Box sx={{ py: 2 }}>
      <MaterialTable
        title="Reservas Pendientes de Aprobación"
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
            title: "REGISTRADA",
            render: (rowData) =>
              rowData.fechaRegistroString
                ? moment(rowData.fechaRegistroString).format("DD/MM/YYYY HH:mm")
                : "-",
          },
          {
            title: "TURNO",
            render: (rowData) => (
              <Typography variant="body2">
                {rowData.fechaInicioString
                  ? moment(rowData.fechaInicioString).format("DD/MM HH:mm")
                  : ""}{" "}
                -{" "}
                {rowData.fechaFinString
                  ? moment(rowData.fechaFinString).format("HH:mm")
                  : ""}
              </Typography>
            ),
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
            title: "HISTORIAL ASISTENCIA",
            render: (rowData) =>
              customInfoAsistenciaCliente(
                rowData.cliente?.cantidadCreadas,
                rowData.cliente?.cantidadSinConcurrencia
              ),
          },
        ]}
        actions={[
          {
            icon: "check",
            tooltip: "Confirmar Reserva",
            onClick: onConfirmClick,
            disabled: loading,
          },
          {
            icon: "clear",
            tooltip: "Rechazar / Cancelar Reserva",
            onClick: onCancelClick,
            disabled: loading,
          },
        ]}
        options={{
          pageSize: 10,
          exportButton: true,
        }}
      />

      <Popover
        open={helpOpen}
        anchorEl={anchorEl}
        onClose={handleHelpClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        transformOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Box sx={{ p: 2, maxWidth: 280 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Historial de Asistencia
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Muestra la cantidad de reservas a las que el usuario concurrió respecto al total de reservas solicitadas históricamente por este cliente.
          </Typography>
        </Box>
      </Popover>

      <AlertCustom
        open={openAlert}
        setOpen={setOpenAlert}
        type={alertProps.type}
        text={alertProps.text}
      />
    </Box>
  );
};

export default ReservasPendientesList;
