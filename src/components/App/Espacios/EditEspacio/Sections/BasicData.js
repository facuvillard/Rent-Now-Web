import React, { useState } from "react";
import {
  Grid,
  TextField,
  Button,
  CircularProgress,
  MenuItem,
  InputAdornment,
  Box,
  Stack,
} from "@mui/material";
import { Formik, Form } from "formik";
import { updateEspacioApi } from "api/espacios";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import {
  tiposEspacio,
  estados,
  tiposPiso,
  infraestructuras,
} from "constants/espacios/constants";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SaveIcon from "@mui/icons-material/Save";

export default function BasicData({ espacio }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});

  const updateEspacio = async (values) => {
    setIsLoading(true);
    try {
      const response = await updateEspacioApi(values, espacio.id);
      if (response.status === "OK") {
        setAlertProps({
          type: "success",
          text: response.message || "Espacio actualizado correctamente",
        });
      } else {
        setAlertProps({
          type: "error",
          text: response.message || "Error al actualizar el espacio",
        });
      }
    } catch (err) {
      setAlertProps({
        type: "error",
        text: err.message || "Error de conexión",
      });
    } finally {
      setIsLoading(false);
      setShowAlert(true);
    }
  };

  return (
    <Box sx={{ p: 1 }}>
      <Formik
        enableReinitialize
        initialValues={{
          nombre: espacio.nombre || "",
          tipoEspacio: espacio.tipoEspacio || "",
          capacidad: espacio.capacidad || "",
          tipoPiso: espacio.tipoPiso || "",
          precioTurno: espacio.precioTurno || "",
          estado: espacio.estado || "",
          infraestructura: espacio.infraestructura || "",
          descripcion: espacio.descripcion || "",
        }}
        onSubmit={(values) => {
          updateEspacio(values);
        }}
      >
        {({ values, handleChange }) => (
          <Form>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="nombre"
                  label="Nombre de la Cancha *"
                  fullWidth
                  value={values.nombre}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  name="tipoEspacio"
                  label="Tipo de Espacio *"
                  fullWidth
                  value={values.tipoEspacio}
                  onChange={handleChange}
                >
                  {tiposEspacio.map((tipo) => (
                    <MenuItem key={tipo} value={tipo}>
                      {tipo}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="capacidad"
                  type="number"
                  label="Capacidad (Jugadores) *"
                  fullWidth
                  value={values.capacidad}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="tipoPiso"
                  select
                  fullWidth
                  label="Tipo de Piso *"
                  value={values.tipoPiso}
                  onChange={handleChange}
                >
                  {tiposPiso.map((tipo) => (
                    <MenuItem key={tipo} value={tipo}>
                      {tipo}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="precioTurno"
                  type="number"
                  label="Precio por Turno *"
                  value={values.precioTurno}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoneyIcon />
                      </InputAdornment>
                    ),
                  }}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="estado"
                  select
                  fullWidth
                  label="Estado *"
                  value={values.estado}
                  onChange={handleChange}
                >
                  {estados.map((estado) => (
                    <MenuItem key={estado} value={estado}>
                      {estado}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="infraestructura"
                  select
                  fullWidth
                  label="Infraestructura *"
                  value={values.infraestructura}
                  onChange={handleChange}
                >
                  {infraestructuras.map((infra) => (
                    <MenuItem key={infra} value={infra}>
                      {infra}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  name="descripcion"
                  multiline
                  rows={3}
                  fullWidth
                  label="Descripción de prestaciones"
                  value={values.descripcion}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <Stack direction="row" justifyContent="flex-end" sx={{ mt: 1 }}>
                  <Button
                    variant="contained"
                    type="submit"
                    color="primary"
                    disabled={isLoading}
                    startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
                    sx={{ px: 4, py: 1.2, borderRadius: 2 }}
                  >
                    {isLoading ? "Guardando..." : "Actualizar Datos"}
                  </Button>
                </Stack>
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
}
