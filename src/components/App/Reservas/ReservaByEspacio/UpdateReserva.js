import React, { useState } from "react";
import {
  Checkbox,
  Grid,
  Typography,
  Button,
  TextField,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Chip,
  Box,
  InputAdornment,
  Alert,
  AlertTitle,
  Stack,
  FormControlLabel,
} from "@mui/material";
import { Formik, Form } from "formik";
import moment from "moment";
import "moment/locale/es";
import firebase from "firebase/compat/app";
import * as constants from "constants/reservas/constants";

const UpdateReserva = ({ reserva, updateHandler, setOpen }) => {
  const [hasChanged, setHasChanged] = useState(false);
  const estadoActual =
    reserva.estados && reserva.estados.length > 0
      ? reserva.estados[reserva.estados.length - 1].estado
      : "";
  const motivoActual =
    reserva.estados && reserva.estados.length > 0
      ? reserva.estados[reserva.estados.length - 1].motivo || ""
      : "";

  let posiblesEstados = [...(constants.posiblesEstados[estadoActual] || [])];
  if (estadoActual && !posiblesEstados.includes(estadoActual)) {
    posiblesEstados.unshift(estadoActual);
  }

  return (
    <Box sx={{ p: 1 }}>
      <Formik
        initialValues={{
          id: reserva.id,
          descripcionComplejo: reserva.complejo?.descripcion || "",
          descripcionEspacio: reserva.espacio?.descripcion || "",
          horaInicio:
            moment(reserva.start || reserva.fechaInicioString).format("DD/MM/YYYY, HH:mm") || "",
          horaFin:
            moment(reserva.end || reserva.fechaFinString).format("DD/MM/YYYY, HH:mm") || "",
          esFijo: reserva.esFijo || false,
          descripcionCliente:
            reserva.title ||
            reserva.nombreCompleto ||
            `${reserva.cliente?.apellido || ""}, ${reserva.cliente?.nombre || ""}`,
          telefonoCliente:
            reserva.telefonoCliente ||
            reserva.cliente?.celular ||
            reserva.cliente?.numTelefono ||
            "",
          monto: reserva.monto || 0,
          estaPagado: reserva.estaPagado || false,
          estado: estadoActual,
          estados: [...(reserva.estados || [])],
          motivo: motivoActual,
          emailCliente: reserva.emailCliente || reserva.cliente?.email || "",
          reservaApp: reserva.reservaApp || false,
        }}
        onSubmit={async (values) => {
          const fechaActualizacion = firebase.firestore.Timestamp.fromDate(moment().toDate());
          const newEstados = [...values.estados];

          if (estadoActual !== values.estado || motivoActual !== values.motivo) {
            newEstados.push({
              estado: values.estado,
              fecha: fechaActualizacion,
              motivo: values.motivo,
            });
          }

          updateHandler({
            ...values,
            estados: newEstados,
          });
          setOpen(false);
        }}
      >
        {({ values, handleChange }) => (
          <Form>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="descripcionEspacio"
                  label="Espacio Deportivo"
                  fullWidth
                  value={values.descripcionEspacio}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6} display="flex" alignItems="center" gap={2}>
                {values.reservaApp && (
                  <Chip label="ORIGEN APP" color="primary" size="small" sx={{ fontWeight: 600 }} />
                )}
                <FormControlLabel
                  control={
                    <Checkbox
                      name="estaPagado"
                      checked={values.estaPagado}
                      onChange={(e) => {
                        setHasChanged(true);
                        handleChange(e);
                      }}
                      color="success"
                    />
                  }
                  label={<Typography fontWeight={600}>PAGADO</Typography>}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  name="horaInicio"
                  label="Fecha y Hora de Inicio"
                  fullWidth
                  value={values.horaInicio}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="horaFin"
                  label="Fecha y Hora de Fin"
                  fullWidth
                  value={values.horaFin}
                  InputProps={{ readOnly: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  name="descripcionCliente"
                  label="Cliente"
                  fullWidth
                  value={values.descripcionCliente}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="telefonoCliente"
                  label="Teléfono del Cliente"
                  fullWidth
                  value={values.telefonoCliente}
                  InputProps={{ readOnly: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  name="monto"
                  label="Monto Total"
                  fullWidth
                  value={values.monto}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    readOnly: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="estado"
                  select
                  fullWidth
                  label="Estado Actual"
                  value={values.estado}
                  onChange={(e) => {
                    setHasChanged(true);
                    handleChange(e);
                  }}
                >
                  {posiblesEstados.map((estado) => (
                    <MenuItem key={estado} value={estado}>
                      {estado}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {values.estado === constants.estados.cancelada && (
                <Grid item xs={12}>
                  <TextField
                    name="motivo"
                    label="Motivo de Cancelación"
                    fullWidth
                    value={values.motivo}
                    onChange={(e) => {
                      setHasChanged(true);
                      handleChange(e);
                    }}
                    helperText="Detalla la razón por la cual se canceló el turno"
                  />
                </Grid>
              )}

              {/* History stepper */}
              {values.estados && values.estados.length > 0 && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ mt: 1 }}>
                    Historial de Estados
                  </Typography>
                  <Stepper activeStep={values.estados.length - 1} orientation="vertical">
                    {values.estados.map((estado, idx) => (
                      <Step key={idx} active completed>
                        <StepLabel>
                          <strong>{estado.estado}</strong> -{" "}
                          {estado.fecha?.toDate
                            ? moment(estado.fecha.toDate()).format("DD/MM/YYYY HH:mm")
                            : ""}
                          {estado.motivo ? ` (${estado.motivo})` : ""}
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </Grid>
              )}

              <Grid item xs={12}>
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <AlertTitle sx={{ fontWeight: 600 }}>Información de modificación</AlertTitle>
                  Solo puedes actualizar el estado y el cobro de la reserva. Para cambiar el horario o cancha, cancela esta reserva y crea una nueva.
                </Alert>
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
                  <Button variant="outlined" color="inherit" onClick={() => setOpen(false)}>
                    Volver
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!hasChanged}
                    sx={{ px: 4 }}
                  >
                    Guardar Cambios
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default UpdateReserva;