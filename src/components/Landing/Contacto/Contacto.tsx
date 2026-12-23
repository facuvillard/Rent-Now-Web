import React, { useState } from "react";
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
import { Formik, Form } from "formik";
import { ApiError, sendContact } from "api";
import LocationFields from "components/utils/LocationFields";
import { useAlert } from "components/utils/useAlert";

export default function Contacto() {
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [sending, setSending] = useState(false);
  const alert = useAlert();

  const send = async (
    data: { nombres: string; apellido: string; email: string; telefono: string; mensaje: string },
    resetForm: () => void,
  ) => {
    if (!province || !city) return alert.warn("Completá provincia y ciudad.");
    setSending(true);
    try {
      await sendContact({
        name: `${data.nombres} ${data.apellido}`.trim(),
        email: data.email,
        phone: data.telefono,
        subject: "Nuevo complejo interesado",
        message: `${data.mensaje}\n\nUbicación: ${city}, ${province}`,
      });
      alert.success("¡Gracias por contactarte! Nos comunicaremos con vos a la brevedad.");
      resetForm();
      setProvince("");
      setCity("");
    } catch (e) {
      alert.fail(e instanceof ApiError && e.status === 429 ? "Ya enviaste varios mensajes. Probá de nuevo más tarde." : e);
    } finally {
      setSending(false);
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
                telefono: "",
                mensaje: "¡Buenas tardes, quiero comenzar a administrar mi complejo con RentNow!",
              }}
              onSubmit={(data, { resetForm }) => send(data, resetForm)}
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
                    <Grid item xs={12}>
                      <TextField name="telefono" label="Teléfono" fullWidth value={values.telefono} onChange={handleChange} />
                      <LocationFields province={province} city={city} onChange={(p, c) => (setProvince(p), setCity(c))} />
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

        {alert.node}
      </Container>
    </Box>
  );
}
