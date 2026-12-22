import React, { useState } from "react";
import {
  Grid,
  TextField,
  Button,
  CircularProgress,
  Checkbox,
  Typography,
  Tooltip,
  InputAdornment,
  Box,
  FormControlLabel,
  Alert,
  AlertTitle,
  Paper,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import { updateComplejoApi } from "api/complejos";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { useParams } from "react-router-dom";
import InfoIcon from "@mui/icons-material/Info";

const DURACIONES = [
  { value: "1", label: "1 hora" },
  { value: "1:30", label: "1 hora y 30 minutos" },
  { value: "2", label: "2 horas" },
  { value: "2:30", label: "2 horas y 30 minutos" },
  { value: "3", label: "3 horas" },
  { value: "3:30", label: "3 horas y 30 minutos" },
];

const ReservasParameters = ({ parametrosReserva = {} }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});
  const { idComplejo } = useParams();
  const [isLoading, setIsLoading] = useState(false);

  const updateComplejo = async (values) => {
    setIsLoading(true);
    const response = await updateComplejoApi(values, idComplejo);
    setIsLoading(false);

    if (response.status === "OK") {
      setAlertProps({
        type: "success",
        text: response.message || "Parámetros actualizados con éxito",
      });
      setShowAlert(true);
    } else {
      setAlertProps({
        type: "error",
        text: response.message || "Error al actualizar parámetros",
      });
      setShowAlert(true);
    }
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Formik
        enableReinitialize
        initialValues={{
          duracionTurno: parametrosReserva.duracionTurno || ["1", "1:30", "2", "2:30", "3", "3:30"],
          tiempoVencimiento: parametrosReserva.tiempoVencimiento || 12,
          tiempoAntesTurno: parametrosReserva.tiempoAntesTurno || 3,
        }}
        onSubmit={async (values) => {
          const valuesToUpdate = {
            parametrosReserva: {
              duracionTurno: values.duracionTurno,
              tiempoAntesTurno: Number(values.tiempoAntesTurno),
              tiempoVencimiento: Number(values.tiempoVencimiento),
            },
          };
          await updateComplejo(valuesToUpdate);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form>
            <Grid container spacing={3}>
              {/* Turn Duration Options */}
              <Grid item xs={12} md={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 2.5,
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#F8FAFC",
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: "#0F172A" }}>
                    Duración permitida de turnos:
                  </Typography>

                  <Grid container spacing={1}>
                    {DURACIONES.map((dur) => {
                      const isChecked = values.duracionTurno.includes(dur.value);
                      return (
                        <Grid item xs={12} sm={6} key={dur.value}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={isChecked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setFieldValue("duracionTurno", [...values.duracionTurno, dur.value]);
                                  } else {
                                    setFieldValue(
                                      "duracionTurno",
                                      values.duracionTurno.filter((v) => v !== dur.value)
                                    );
                                  }
                                }}
                                color="primary"
                              />
                            }
                            label={dur.label}
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                </Paper>
              </Grid>

              {/* Time buffer settings */}
              <Grid item xs={12} md={6}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Field
                      name="tiempoVencimiento"
                      label="Tiempo para cancelar si no se confirma"
                      fullWidth
                      type="number"
                      size="small"
                      as={TextField}
                      InputProps={{
                        endAdornment: <InputAdornment position="end">horas</InputAdornment>,
                      }}
                    />
                    <Tooltip title="Si un cliente realiza una reserva desde la app y esta no es confirmada dentro de este lapso de horas, se cancelará automáticamente." arrow>
                      <InfoIcon color="primary" />
                    </Tooltip>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Field
                      name="tiempoAntesTurno"
                      label="Anticipación mínima para reservar"
                      fullWidth
                      type="number"
                      size="small"
                      as={TextField}
                      InputProps={{
                        endAdornment: <InputAdornment position="end">horas</InputAdornment>,
                      }}
                    />
                    <Tooltip title="Cuántas horas antes como mínimo podrá reservar un cliente antes de la hora de inicio del turno." arrow>
                      <InfoIcon color="primary" />
                    </Tooltip>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button
                  variant="contained"
                  type="submit"
                  color="primary"
                  disabled={isLoading}
                  sx={{ px: 4, py: 1.2, fontWeight: 700 }}
                >
                  {isLoading ? <CircularProgress size={24} color="inherit" /> : "Actualizar Parámetros"}
                </Button>
              </Grid>

              <Grid item xs={12}>
                <Alert severity="info" sx={{ mt: 2 }}>
                  <AlertTitle>Configuración exclusiva para la App móvil</AlertTitle>
                  Estas configuraciones aplican únicamente para turnos solicitados por clientes a través de la aplicación RentNow. No afectan los turnos cargados manualmente desde tu calendario web.
                </Alert>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>

      <AlertCustom
        type={alertProps.type}
        text={alertProps.text}
        open={showAlert}
        setOpen={setShowAlert}
      />
    </Box>
  );
};

export default ReservasParameters;
