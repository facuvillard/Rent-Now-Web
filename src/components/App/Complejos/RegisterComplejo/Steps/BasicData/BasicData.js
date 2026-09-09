import React from "react";
import {
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Box,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Field } from "formik";

const BasicData = ({ errors = {}, touched = {} }) => {
  return (
    <Box sx={{ width: "100%", py: 2 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: 700, mb: 1, color: "#0F172A" }}>
        Datos Básicos del Complejo
      </Typography>
      <Typography variant="body2" align="center" sx={{ color: "#64748B", mb: 4 }}>
        Ingresa la información general de contacto y redes sociales de tu establecimiento.
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12} sm={6}>
          <Field
            name="nombre"
            label="Nombre del Complejo"
            fullWidth
            required
            error={!!errors.nombre && touched.nombre}
            helperText={touched.nombre ? errors.nombre : null}
            as={TextField}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Field
            name="telefono"
            label="Teléfono de Contacto"
            fullWidth
            required
            error={!!errors.telefono && touched.telefono}
            helperText={touched.telefono ? errors.telefono : null}
            as={TextField}
          />
        </Grid>
        <Grid item xs={12}>
          <Field
            name="email"
            label="Correo Electrónico"
            type="email"
            fullWidth
            required
            error={!!errors.email && touched.email}
            helperText={touched.email ? errors.email : null}
            as={TextField}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Field
            name="redes.facebook"
            fullWidth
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
      </Grid>
    </Box>
  );
};

export default BasicData;
