import React, { useState, useEffect } from "react";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  FormControlLabel,
  Checkbox,
  Button,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  AlertTitle,
  Stack,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DateRangeIcon from "@mui/icons-material/DateRange";
import AlarmIcon from "@mui/icons-material/Alarm";
import AlarmOffIcon from "@mui/icons-material/AlarmOff";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import { useParams } from "react-router-dom";
import moment from "moment";
import "moment/locale/es";
import es from "date-fns/locale/es";
import { registerReservaApi, getReservasByWeekAndEspacio } from "api/reservas";
import { addClienteToComplejo } from "api/complejos";
import RegisterCliente from "./RegisterCliente";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { estados } from "constants/reservas/constants";

const RegisterReserva = ({ espacio, handleClickReservaRegistradaConExito }) => {
  const { idComplejo } = useParams();
  const [esClienteNuevo, setEsClienteNuevo] = useState(false);
  const [fechaInicio, setFechaInicio] = useState(moment().toDate());
  const [fechaFin, setFechaFin] = useState(moment().add(60, "minutes").toDate());
  const [duracion, setDuracion] = useState(1);
  const [esFijo, setEsFijo] = useState(false);
  const [estaPagado, setEstaPagado] = useState(false);
  const [timesToExclude, setTimesToExclude] = useState([]);
  const [timesToExcludeFin, setTimesToExcludeFin] = useState([]);
  const [numeroSemana, setNumeroSemana] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");

  const [reserva, setReserva] = useState({
    fechaInicio: moment().toDate(),
    fechaFin: moment().add(60, "minutes").toDate(),
    duracion: 1,
    monto: 0,
    esFijo: false,
    estaPagado: false,
    complejo: { id: idComplejo || "", descripcion: "" },
    espacio: {
      id: espacio.id,
      descripcion: espacio.nombre,
      tipoEspacio: espacio.tipoEspacio,
    },
    estados: [],
    cliente: { nombre: "", apellido: "", numTelefono: "" },
    estadoActual: "CONFIRMADA",
  });

  useEffect(() => {
    setReserva((old) => ({
      ...old,
      complejo: { id: idComplejo },
      espacio: {
        id: espacio.id,
        descripcion: espacio.nombre,
        tipoEspacio: espacio.tipoEspacio,
      },
    }));
  }, [espacio, idComplejo]);

  useEffect(() => {
    setReserva((old) => ({
      ...old,
      fechaFin,
      fechaInicio,
      duracion,
      esFijo,
      estaPagado,
      monto: duracion * (espacio.precioTurno || 0),
    }));
  }, [duracion, fechaFin, fechaInicio, esFijo, estaPagado, espacio.precioTurno]);

  // Round hour to nearest 30 min
  useEffect(() => {
    const fechaHoy = moment();
    const diferencia = 30 - (fechaHoy.minute() % 30);
    let start = fechaHoy.add(diferencia, "minutes").toDate();

    timesToExclude.forEach((timeToExclude) => {
      if (moment(start).isSame(timeToExclude, "minute")) {
        start = moment(start).add(30, "minutes").toDate();
      }
    });
    setFechaInicio(start);
    setFechaFin(moment(start).add(60, "minutes").toDate());
  }, [timesToExclude]);

  useEffect(() => {
    setFechaFin(moment(fechaInicio).add(60, "minutes").toDate());

    if (moment(fechaInicio).week() === numeroSemana) return;
    setNumeroSemana(moment(fechaInicio).week());

    async function loadWeekReservas() {
      const reservasSemana = await getReservasByWeekAndEspacio(fechaInicio, espacio.id);
      if (Array.isArray(reservasSemana)) {
        let hoursToBlock = [];
        let hoursToBlockFin = [];

        reservasSemana.forEach((r) => {
          if (
            r.estados &&
            r.estados.length > 0 &&
            r.estados[r.estados.length - 1].estado === estados.cancelada
          ) {
            return;
          }

          let d = r.duracion || 1;
          let lastFecha = moment(r.fechaInicio);
          hoursToBlock.push(r.fechaInicio);
          while (d > 0.5) {
            lastFecha = lastFecha.add(30, "minutes");
            hoursToBlock.push(lastFecha.toDate());
            hoursToBlockFin.push(lastFecha.toDate());
            d -= 0.5;
          }
          hoursToBlockFin.push(r.fechaFin);
        });

        setTimesToExclude(hoursToBlock);
        setTimesToExcludeFin(hoursToBlockFin);
      }
    }

    loadWeekReservas();
  }, [fechaInicio, espacio.id, numeroSemana]);

  // Calculate duration
  useEffect(() => {
    const diffHours = moment(fechaFin).diff(fechaInicio, "hours", true);
    const dur = Math.max(0.5, Math.round(diffHours * 2) / 2);
    setDuracion(dur);
  }, [fechaFin, fechaInicio]);

  const handleFechaInicioChange = (date) => {
    setFechaInicio(date);
    setFechaFin(moment(date).add(60, "minutes").toDate());
  };

  const handleRegistroReserva = async () => {
    if (!reserva.cliente?.nombre || !reserva.cliente?.apellido || !reserva.cliente?.numTelefono) {
      setAlertCustomText("Debes seleccionar un cliente existente o completar los datos del nuevo cliente.");
      setAlertCustomType("warning");
      setAlertCustomOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      if (esClienteNuevo) {
        const clienteRegistrado = await addClienteToComplejo(idComplejo, reserva.cliente);
        if (clienteRegistrado.status === "OK") {
          reserva.cliente = clienteRegistrado.data;
          const result = await registerReservaApi(reserva);
          if (result.status === "OK") {
            handleClickReservaRegistradaConExito();
          } else {
            setAlertCustomText("Error al crear la reserva: " + result.message);
            setAlertCustomType("error");
            setAlertCustomOpen(true);
          }
        } else {
          setAlertCustomText(clienteRegistrado.message || "Error al registrar cliente");
          setAlertCustomType("error");
          setAlertCustomOpen(true);
        }
      } else {
        const result = await registerReservaApi(reserva);
        if (result.status === "OK") {
          handleClickReservaRegistradaConExito();
        } else {
          setAlertCustomText("Error al registrar reserva: " + result.message);
          setAlertCustomType("error");
          setAlertCustomOpen(true);
        }
      }
    } catch (err) {
      setAlertCustomText(err.message || "Error inesperado");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ py: 1 }}>
      <Box mb={3}>
        <Typography variant="h5" fontWeight={700} color="text.primary">
          Registrar Nueva Reserva
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Cancha: <strong>{espacio.nombre}</strong> — Precio: <strong>${espacio.precioTurno} / turno</strong>
        </Typography>
      </Box>

      <Stack spacing={3}>
        {/* Accordion 1: Turno */}
        <Accordion defaultExpanded sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <AccessTimeIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Datos del Turno y Horario
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} sm={6} md={3}>
                <Datepicker
                  selected={fechaInicio}
                  onChange={handleFechaInicioChange}
                  dateFormat="dd/MM/yyyy"
                  locale={es}
                  minDate={moment().toDate()}
                  customInput={
                    <TextField
                      label="Fecha de la Reserva"
                      fullWidth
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
              <Grid item xs={12} sm={6} md={3}>
                <Datepicker
                  selected={fechaInicio}
                  onChange={handleFechaInicioChange}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={30}
                  timeCaption="Inicio"
                  dateFormat="HH:mm"
                  timeFormat="HH:mm"
                  excludeTimes={timesToExclude.filter((d) =>
                    moment(fechaInicio).isSame(d, "day")
                  )}
                  minTime={
                    moment(fechaInicio).isSame(moment(), "day")
                      ? moment().toDate()
                      : moment(fechaInicio).hour(8).minute(0).toDate()
                  }
                  maxTime={moment(fechaInicio).hour(23).minute(30).toDate()}
                  customInput={
                    <TextField
                      fullWidth
                      label="Hora Inicio"
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="start">
                            <AlarmIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Datepicker
                  selected={fechaFin}
                  onChange={(date) => setFechaFin(date)}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={30}
                  timeCaption="Fin"
                  minTime={moment(fechaInicio).add(30, "minutes").toDate()}
                  maxTime={moment(fechaInicio).hour(23).minute(59).toDate()}
                  dateFormat="HH:mm"
                  timeFormat="HH:mm"
                  excludeTimes={timesToExcludeFin.filter((d) =>
                    moment(fechaInicio).isSame(d, "day")
                  )}
                  customInput={
                    <TextField
                      fullWidth
                      label="Hora Fin"
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="start">
                            <AlarmOffIcon />
                          </InputAdornment>
                        ),
                      }}
                    />
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={estaPagado}
                      onChange={(e) => setEstaPagado(e.target.checked)}
                      color="success"
                    />
                  }
                  label={<Typography fontWeight={600}>Cobrado / Pagado</Typography>}
                />
              </Grid>
              <Grid item xs={12}>
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <AlertTitle sx={{ fontWeight: 700 }}>
                    Duración: {duracion} hora(s) — Monto a abonar: <strong>${reserva.monto}</strong>
                  </AlertTitle>
                </Alert>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Accordion 2: Cliente */}
        <Accordion defaultExpanded sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <PersonIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Datos del Cliente
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 2 }} />
            <RegisterCliente
              esClienteNuevo={esClienteNuevo}
              setEsClienteNuevo={setEsClienteNuevo}
              idComplejo={idComplejo}
              reserva={reserva}
              setReserva={setReserva}
            />
          </AccordionDetails>
        </Accordion>
      </Stack>

      {/* Confirm Button */}
      <Box display="flex" justifyContent="flex-end" mt={3}>
        <Button
          onClick={handleRegistroReserva}
          variant="contained"
          color="primary"
          size="large"
          disabled={isSubmitting}
          startIcon={<CheckCircleOutlineIcon />}
          sx={{ px: 4, py: 1.2, borderRadius: 2 }}
        >
          {isSubmitting ? "Registrando..." : "Confirmar y Guardar Reserva"}
        </Button>
      </Box>

      <AlertCustom
        type={alertCustomType}
        text={alertCustomText}
        open={alertCustomOpen}
        setOpen={setAlertCustomOpen}
      />
    </Box>
  );
};

export default RegisterReserva;
