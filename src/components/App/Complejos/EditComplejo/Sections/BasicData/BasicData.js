import React, { useState } from "react";
import {
  Grid,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Box,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Formik, Form, Field } from "formik";
import { updateComplejoApi } from 'api/complejos';
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import { useParams } from "react-router-dom";

const BasicData = ({ complejo = {} }) => {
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
        text: response.message || "Datos actualizados con éxito",
      });
      setShowAlert(true);
    } else {
      setAlertProps({
        type: "error",
        text: response.message || "Error al actualizar datos",
      });
      setShowAlert(true);
    }
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Formik
        enableReinitialize
        initialValues={{
          nombre: complejo.nombre || "",
          telefono: complejo.telefono || "",
          email: complejo.email || "",
          redes: {
            instagram: complejo.instagram || "",
            facebook: complejo.facebook || "",
            twitter: complejo.twitter || "",
          },
        }}
        onSubmit={async (values) => {
          const valuesToUpdate = {
            telefono: values.telefono,
            email: values.email,
            redes: values.redes,
          };
          await updateComplejo(valuesToUpdate);
        }}
      >
        <Form>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Field
                name="nombre"
                label="Nombre del Complejo (Solo Lectura)"
                disabled
                fullWidth
                size="small"
                as={TextField}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field
                name="telefono"
                label="Teléfono"
                fullWidth
                size="small"
                required
                as={TextField}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field
                name="email"
                label="Email de Contacto"
                type="email"
                fullWidth
                size="small"
                required
                as={TextField}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Field
                name="redes.facebook"
                fullWidth
                size="small"
                label="Facebook"
                as={TextField}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FacebookIcon sx={{ color: "#1877F2" }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Field
                name="redes.instagram"
                fullWidth
                size="small"
                label="Instagram"
                as={TextField}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <InstagramIcon sx={{ color: "#E4405F" }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Field
                name="redes.twitter"
                fullWidth
                size="small"
                label="Twitter / X"
                as={TextField}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <TwitterIcon sx={{ color: "#1DA1F2" }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <Button
                variant="contained"
                type="submit"
                color="primary"
                disabled={isLoading}
                sx={{ px: 4, py: 1.2, fontWeight: 700 }}
              >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : "Guardar Cambios"}
              </Button>
            </Grid>
          </Grid>
        </Form>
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

export default BasicData;