import React, { useState } from "react";
import {
  RadioGroup,
  Grid,
  Typography,
  Button,
  Radio,
  TextField,
  CircularProgress,
  Container,
  Paper,
  Box,
  FormControlLabel,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import { ApiError, sendHelp } from "api";
import { useAuth } from "auth/AuthProvider";
import { useAlert } from "components/utils/useAlert";

export default function Ayuda() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const alert = useAlert();

  const handleSubmit = async (values: { motivo: string; descripcion: string }, { resetForm }: { resetForm: () => void }) => {
    if (!values.descripcion.trim()) return alert.warn("Escribí tu consulta antes de enviarla.");
    setIsLoading(true);
    try {
      await sendHelp(values.motivo, values.descripcion);
      alert.success("¡Tu consulta ha sido enviada con éxito! Te responderemos a la brevedad.");
      resetForm();
    } catch (e) {
      alert.fail(e instanceof ApiError && e.status === 429 ? "Ya enviaste varias consultas. Probá de nuevo más tarde." : e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center" mb={2}>
            <SupportAgentIcon color="primary" sx={{ fontSize: 40 }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Centro de Ayuda y Soporte
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Estamos para ayudarte con cualquier inquietud sobre la gestión de tu complejo.
              </Typography>
            </Box>
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Elige el motivo de tu contacto y déjanos un detalle. Te responderemos dentro de las próximas 24 a 48 hs hábiles a tu correo de registro (<strong>{user?.email}</strong>).
          </Typography>

          <Formik
            initialValues={{
              motivo: "Dudas respecto al sistema",
              descripcion: "",
            }}
            onSubmit={handleSubmit}
          >
            {({ values, handleChange }) => (
              <Form>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Motivo de la Consulta:
                </Typography>
                <RadioGroup
                  name="motivo"
                  value={values.motivo}
                  onChange={handleChange}
                  sx={{ mb: 3 }}
                >
                  <FormControlLabel
                    value="Error en el sistema"
                    control={<Radio color="primary" />}
                    label="Reportar un problema técnico o error en el sistema"
                  />
                  <FormControlLabel
                    value="Dudas respecto al sistema"
                    control={<Radio color="primary" />}
                    label="Dudas sobre la configuración de canchas o reservas"
                  />
                  <FormControlLabel
                    value="Alta de complejo"
                    control={<Radio color="primary" />}
                    label="Solicitar el alta de una nueva sucursal o predio"
                  />
                  <FormControlLabel
                    value="Otro"
                    control={<Radio color="primary" />}
                    label="Otras consultas comerciales o soporte"
                  />
                </RadioGroup>

                <TextField
                  name="descripcion"
                  label="Detalle de tu consulta o mensaje *"
                  fullWidth
                  multiline
                  rows={5}
                  value={values.descripcion}
                  onChange={handleChange}
                  placeholder="Explica detalladamente qué sucedió o qué necesitas resolver..."
                  sx={{ mb: 4 }}
                />

                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Button
                    variant="outlined"
                    color="inherit"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/app/complejos")}
                  >
                    Volver
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={isLoading}
                    startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                    sx={{ px: 4, py: 1.2, borderRadius: 2 }}
                  >
                    {isLoading ? "Enviando..." : "Enviar Consulta"}
                  </Button>
                </Stack>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>

      {alert.node}
    </Container>
  );
}
