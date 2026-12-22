import React, { useState, useEffect } from "react";
import {
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Container,
  CircularProgress,
  Box,
  Card,
  CardContent,
  Autocomplete,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { getProvincesApi, getCitiesByProvincesApi } from "../../../api/geoApi";
import { sendEmailWithHTMLApi } from "../../../api/misc";
import { Formik, Form } from "formik";
import AlertCustom from "../../utils/AlertCustom/AlertCustom";
import { CONTACTO } from "../../../assets/html/contacto";

export default function Contacto() {
  const [provincias, setProvincias] = useState([]);
  const [ciudades, setCiudades] = useState([]);
  const [ciudad, setCiudad] = useState("");

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getProvincesApi()
      .then((result) => {
        if (result && result.provincias) {
          setProvincias(result.provincias);
        }
      })
      .catch(() => {});
  }, []);

  const handleSendEmail = async (data, resetForm) => {
    setSending(true);
    const formatedData = {
      destinatario: "contacto.rentnow@gmail.com",
      asunto: "Contacto RentNow - Nuevo Complejo Interesado",
      contenido: CONTACTO(
        data.nombres,
        data.apellido,
        data.email,
        data.provincia,
        data.ciudad,
        data.mensaje
      ),
      adjuntos: null,
    };

    try {
      const result = await sendEmailWithHTMLApi(formatedData);
      if (result.status === "OK") {
        setAlertCustomText("¡Gracias por contactarte! Nos comunicaremos con vos a la brevedad.");
        setAlertCustomType("success");
        resetForm();
      } else {
        setAlertCustomText(result.message || "Error al enviar el mensaje");
        setAlertCustomType("error");
      }
    } catch (err) {
      setAlertCustomText(err.message || "Error de red");
      setAlertCustomType("error");
    } finally {
      setSending(false);
      setAlertCustomOpen(true);
    }
  };

  const handleCitiesChange = async (cityVal, provinceVal) => {
    setCiudad(cityVal);
    if (cityVal.length < 3 || !provinceVal) return;
    try {
      const result = await getCitiesByProvincesApi(provinceVal, cityVal);
      if (result && result.localidades) {
        setCiudades(result.localidades.map((loc) => loc.nombre));
      }
    } catch (err) {
      setCiudades([]);
    }
  };

  return (
    <Box id="Contacto" sx={{ py: 12, bgcolor: "#F8FAFC" }}>
      <Container maxWidth="md">
        <Box textAlign="center" mb={6}>
          <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing={1.5}>
            COMENZÁ HOY MISMO
          </Typography>
          <Typography variant="h3" fontWeight={800} color="text.primary" sx={{ mt: 1 }}>
            Sumá tu Complejo Deportivo
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, mx: "auto", mt: 1.5 }}>
            Completá tus datos y un representante de RentNow se pondrá en contacto para configurar tus canchas.
          </Typography>
        </Box>

        <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Formik
              initialValues={{
                nombres: "",
                apellido: "",
                email: "",
                provincia: "",
                ciudad: "",
                mensaje: "¡Buenas tardes, quiero comenzar a administrar mi complejo con RentNow!",
              }}
              onSubmit={(data, { resetForm }) => handleSendEmail(data, resetForm)}
            >
              {({ values, handleChange }) => (
                <Form>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="nombres"
                        label="Nombres"
                        fullWidth
                        value={values.nombres}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        name="apellido"
                        label="Apellido"
                        fullWidth
                        value={values.apellido}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        type="email"
                        name="email"
                        label="Correo Electrónico"
                        fullWidth
                        value={values.email}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        required
                        label="Provincia"
                        name="provincia"
                        value={values.provincia}
                        onChange={(e) => {
                          values.ciudad = "";
                          handleChange(e);
                        }}
                      >
                        {provincias.map((prov) => (
                          <MenuItem key={prov.id} value={prov.nombre}>
                            {prov.nombre}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disabled={!values.provincia}
                        value={values.ciudad}
                        onChange={(_, newValue) => {
                          handleChange({ target: { name: "ciudad", value: newValue || "" } });
                        }}
                        inputValue={ciudad}
                        onInputChange={(_, value) => {
                          handleCitiesChange(value, values.provincia);
                        }}
                        options={ciudades}
                        renderInput={(params) => (
                          <TextField {...params} required label="Ciudad" />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        name="mensaje"
                        label="Mensaje o Consulta"
                        fullWidth
                        multiline
                        rows={4}
                        value={values.mensaje}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12} textAlign="center">
                      <Button
                        color="primary"
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={sending}
                        startIcon={sending ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                        sx={{ px: 5, py: 1.3, borderRadius: 2, fontWeight: 700 }}
                      >
                        {sending ? "Enviando..." : "Enviar Solicitud"}
                      </Button>
                    </Grid>
                  </Grid>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>

        <AlertCustom
          type={alertCustomType}
          text={alertCustomText}
          open={alertCustomOpen}
          setOpen={setAlertCustomOpen}
        />
      </Container>
    </Box>
  );
}
