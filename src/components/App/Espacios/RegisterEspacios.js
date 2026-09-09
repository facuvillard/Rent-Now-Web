import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  InputAdornment,
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Stack,
  Divider,
} from "@mui/material";
import { Formik, Form } from "formik";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SaveIcon from "@mui/icons-material/Save";
import { useParams, useNavigate } from "react-router-dom";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { createEspacio, getDocRefApi } from "api/espacios";
import {
  tiposEspacio,
  estados,
  tiposPiso,
  infraestructuras,
} from "constants/espacios/constants";
import { ImageUploader } from "components/App/Complejos/RegisterComplejo/Steps/Fotos/ImageUploader";

export default function RegisterEspacios() {
  const navigate = useNavigate();
  const { idComplejo } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [contentAlert, setContentAlert] = useState("");
  const [severityAlert, setSeverityAlert] = useState("info");
  const [docRef, setDocRef] = useState(null);
  const [foto, setFoto] = useState([]);

  useEffect(() => {
    getDocRefApi().then((resp) => {
      if (resp.status === "OK") {
        setDocRef(resp.data);
      }
    });
  }, []);

  const getUrls = React.useCallback((urls) => {
    setFoto(urls);
  }, []);

  const registrarEspacio = async (espacio) => {
    if (
      !espacio.nombre ||
      !espacio.tipoEspacio ||
      !espacio.capacidad ||
      !espacio.tipoPiso ||
      !espacio.infraestructura ||
      !espacio.estado ||
      !espacio.precioTurno
    ) {
      setContentAlert("Por favor completa todos los campos obligatorios (*)!");
      setSeverityAlert("warning");
      setOpenAlert(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await createEspacio(docRef, {
        ...espacio,
        idComplejo,
        foto: Array.isArray(foto) ? foto : (foto ? [foto] : []),
      });

      if (response.status === "OK") {
        setContentAlert("El espacio ha sido registrado con éxito");
        setSeverityAlert("success");
        setOpenAlert(true);
        setTimeout(() => {
          navigate(`/app/complejos/${idComplejo}/espacios`);
        }, 1200);
      } else {
        setContentAlert(response.message || "Error al registrar el espacio");
        setSeverityAlert("error");
        setOpenAlert(true);
      }
    } catch (err) {
      setContentAlert(err.message || "Error inesperado al guardar");
      setSeverityAlert("error");
      setOpenAlert(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Nuevo Espacio / Cancha
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Registra una nueva cancha para habilitar sus reservas.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/app/complejos/${idComplejo}/espacios`)}
          sx={{ borderRadius: 2 }}
        >
          Volver
        </Button>
      </Box>

      <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 4 }}>
          <Formik
            initialValues={{
              nombre: "",
              tipoEspacio: "",
              capacidad: "",
              tipoPiso: "",
              precioTurno: "",
              estado: "Activo",
              infraestructura: "",
              descripcion: "",
            }}
            onSubmit={(values) => {
              registrarEspacio(values);
            }}
          >
            {({ values, handleChange }) => (
              <Form>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="nombre"
                      label="Nombre de la Cancha / Espacio *"
                      fullWidth
                      value={values.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Cancha 1 Fútbol 5 Sintético"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      name="tipoEspacio"
                      label="Deporte / Tipo de Espacio *"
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
                      placeholder="Ej: 10"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="tipoPiso"
                      select
                      fullWidth
                      label="Tipo de Piso / Superficie *"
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
                      label="Estado Inicial *"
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
                      rows={2}
                      fullWidth
                      label="Descripción y Prestaciones"
                      placeholder="Ej: Iluminación LED, techada, pelotas incluidas..."
                      value={values.descripcion}
                      onChange={handleChange}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom sx={{ mt: 1 }}>
                      Foto del Espacio
                    </Typography>
                    {docRef && (
                      <ImageUploader
                        maxFiles={1}
                        url={`espacios/${docRef.id}/imagenes-espacio`}
                        getUrls={getUrls}
                      />
                    )}
                  </Grid>

                  <Grid item xs={12}>
                    <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
                      <Button
                        variant="outlined"
                        color="inherit"
                        onClick={() => navigate(`/app/complejos/${idComplejo}/espacios`)}
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        disabled={isLoading}
                        startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
                        sx={{ px: 4, py: 1.2, borderRadius: 2 }}
                      >
                        {isLoading ? "Guardando..." : "Registrar Espacio"}
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>

      <AlertCustom
        type={severityAlert}
        text={contentAlert}
        open={openAlert}
        setOpen={setOpenAlert}
      />
    </Container>
  );
}
