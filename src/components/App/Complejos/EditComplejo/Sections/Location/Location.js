import React from 'react';
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { GOOGLE_MAP_KEY } from "constants/apiKeys";
import { Grid, TextField, Box, Alert, AlertTitle } from "@mui/material";

const Location = ({ complejo = {} }) => {
  const geoPoint = {
    lat: complejo.latitud || -31.4201,
    lng: complejo.longitud || -64.1888,
  };
  const style = {
    width: "100%",
    height: "280px",
    borderRadius: "12px",
    border: "1px solid #E2E8F0",
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box sx={{ borderRadius: 3, overflow: "hidden", mb: 2 }}>
            <LoadScript googleMapsApiKey={GOOGLE_MAP_KEY}>
              <GoogleMap mapContainerStyle={style} center={geoPoint} zoom={16}>
                <Marker position={geoPoint} />
              </GoogleMap>
            </LoadScript>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField disabled size="small" label="Provincia" fullWidth value={complejo.provincia || ""} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField disabled size="small" label="Ciudad" fullWidth value={complejo.ciudad || ""} />
        </Grid>
        <Grid item xs={12} sm={5}>
          <TextField disabled size="small" label="Calle" fullWidth value={complejo.calle || ""} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <TextField disabled size="small" label="Número" fullWidth value={complejo.numero || ""} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <TextField disabled size="small" label="Barrio" fullWidth value={complejo.barrio || ""} />
        </Grid>
      </Grid>

      <Alert severity="info" sx={{ mt: 3 }}>
        <AlertTitle>Ubicación Verificada</AlertTitle>
        Los datos de ubicación geográfica no pueden modificarse directamente una vez dado de alta el complejo. Para solicitar un cambio de domicilio, contáctanos a través de la sección de Ayuda.
      </Alert>
    </Box>
  );
};

export default Location;