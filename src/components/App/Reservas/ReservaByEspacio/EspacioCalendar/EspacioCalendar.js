import React, { useState, useEffect } from "react";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import moment from "moment";
import "moment/locale/es";
import {
  getReservasSixWeeksAndEspacioRealTime,
  updateReservaStateAndPayment,
} from "api/reservas";
import UpdateReserva from "components/App/Reservas/ReservaByEspacio/UpdateReserva";
import Dialog from "components/utils/Dialog/Dialog";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { colorsByEstado, estados } from "constants/reservas/constants";
import StateReferences from "./StateReferences";
import {
  Box,
  Button,
  Popover,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import firebase from "firebase/compat/app";

moment.locale("es");
const localizer = momentLocalizer(moment);

const EspacioCalendar = ({ espacio }) => {
  const [reservas, setReservas] = useState([]);
  const [fecha, setFecha] = useState(moment().toDate());

  const [dialogContent, setDialogContent] = useState(null);
  const [open, setOpen] = useState(false);

  const [showAlert, setShowAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});

  const formatReservas = (rawReservas) => {
    if (!rawReservas) return setReservas([]);
    const formatted = rawReservas.map((reserva) => ({
      id: reserva.id,
      start: reserva.fechaInicio?.toDate ? reserva.fechaInicio.toDate() : new Date(reserva.fechaInicio),
      end: reserva.fechaFin?.toDate ? reserva.fechaFin.toDate() : new Date(reserva.fechaFin),
      title: `${reserva.cliente?.apellido || ""}, ${reserva.cliente?.nombre || ""}`,
      esFijo: reserva.esFijo,
      estaPagado: reserva.estaPagado,
      monto: reserva.monto,
      espacio: reserva.espacio,
      complejo: reserva.complejo,
      estados: reserva.estados || [],
      telefonoCliente: reserva.cliente?.numTelefono || reserva.cliente?.celular || "",
      reservaApp: reserva.reservaApp,
      emailCliente: reserva.cliente?.email,
    }));
    setReservas(formatted);
  };

  const dateChange = (newDate) => {
    if (moment(newDate).month() !== moment(fecha).month()) {
      setFecha(moment(newDate).toDate());
    }
  };

  useEffect(() => {
    if (!espacio?.id) return;
    const unsubscribe = getReservasSixWeeksAndEspacioRealTime(fecha, espacio.id, formatReservas);
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [espacio, fecha]);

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
      setAlertProps({
        type: response.status === "OK" ? "success" : "error",
        text: response.message,
      });
    } catch (err) {
      setAlertProps({ type: "error", text: err.message });
    } finally {
      setShowAlert(true);
    }
  };

  const iniciarReservaHandler = async (event) => {
    const fechaActualizacion = firebase.firestore.Timestamp.fromDate(moment().toDate());
    const id = event.id;
    const estadosNuevos = [...(event.estados || [])];
    estadosNuevos.push({
      estado: estados.enCurso,
      fecha: fechaActualizacion,
      motivo: "",
    });

    try {
      const response = await updateReservaStateAndPayment({ estados: estadosNuevos }, id);
      setAlertProps({
        type: response.status === "OK" ? "success" : "error",
        text: response.message,
      });
    } catch (err) {
      setAlertProps({ type: "error", text: err.message });
    } finally {
      setShowAlert(true);
    }
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const handleHelpClick = (event) => setAnchorEl(event.currentTarget);
  const handleHelpClose = () => setAnchorEl(null);
  const helpOpen = Boolean(anchorEl);

  const CustomEvent = ({ event }) => {
    const estadoActual =
      event.estados && event.estados.length > 0
        ? event.estados[event.estados.length - 1].estado
        : "";

    return (
      <Box sx={{ p: 0.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          <Typography variant="body2" component="span" fontWeight={700}>
            {event.title}
          </Typography>
          <Typography variant="caption" component="span" sx={{ ml: 1, opacity: 0.9 }}>
            ({estadoActual}{event.estaPagado ? " • $" : ""})
          </Typography>
        </Box>

        {estadoActual === estados.enHorario && (
          <Button
            size="small"
            variant="contained"
            color="success"
            startIcon={<PlayArrowIcon />}
            sx={{ py: 0, px: 1, fontSize: "0.7rem", height: 22 }}
            onClick={(e) => {
              e.stopPropagation();
              iniciarReservaHandler(event);
            }}
          >
            Iniciar
          </Button>
        )}
      </Box>
    );
  };

  return (
    <Box sx={{ position: "relative" }}>
      <Box
        sx={{
          height: "72vh",
          backgroundColor: "#fff",
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          p: 1.5,
          "& .rbc-event": {
            borderRadius: "6px",
            border: "none",
            boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
          },
          "& .rbc-today": {
            backgroundColor: "rgba(245, 158, 11, 0.05)",
          },
          "& .rbc-header": {
            py: 1,
            fontWeight: 700,
            fontSize: "0.85rem",
          },
        }}
      >
        <Calendar
          popup
          culture="es"
          messages={{
            today: "Hoy",
            previous: "Anterior",
            next: "Siguiente",
            month: "Mes",
            week: "Semana",
            agenda: "Agenda",
            day: "Día",
          }}
          step={60}
          timeslots={2}
          localizer={localizer}
          defaultView={Views.DAY}
          defaultDate={fecha}
          onNavigate={dateChange}
          events={reservas}
          showMultiDayTimes
          eventPropGetter={(event) => {
            const estadoReserva =
              event.estados && event.estados.length > 0
                ? event.estados[event.estados.length - 1].estado
                : "";
            const bg = colorsByEstado[estadoReserva] || "#3B82F6";
            return {
              style: {
                backgroundColor: bg,
                color: "#FFFFFF",
              },
            };
          }}
          components={{
            event: CustomEvent,
          }}
          onSelectEvent={(event) => updateDialogHandler(event)}
          min={moment(fecha).hour(8).minutes(0).toDate()}
          max={moment(fecha).hour(23).minutes(59).toDate()}
          formats={{
            timeGutterFormat: "HH:mm",
            eventTimeRangeFormat: (dates) =>
              `${moment(dates.start).format("HH:mm")} - ${moment(dates.end).format("HH:mm")}`,
          }}
        />
      </Box>

      {/* Legend Popover Button */}
      <Box display="flex" justifyContent="center" mt={2}>
        <Button
          size="small"
          variant="outlined"
          color="inherit"
          onClick={handleHelpClick}
          startIcon={<HelpOutlineIcon />}
          sx={{ borderRadius: 2 }}
        >
          Referencias de Estados
        </Button>
        <Popover
          open={helpOpen}
          anchorEl={anchorEl}
          onClose={handleHelpClose}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          transformOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <StateReferences />
        </Popover>
      </Box>

      <Dialog
        title="Modificar Reserva"
        open={open}
        setOpen={setOpen}
        size="md"
      >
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

export default EspacioCalendar;
