import React, { useEffect, useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { GOOGLE_MAP_KEY } from "constants/apiKeys";
import { useFormikContext, Field } from "formik";
import firebase from "firebase";
import {
  TextField,
  Grid,
  Select,
  FormControl,
  InputLabel,
  Typography,
  MenuItem,
  Autocomplete,
  Box,
  Alert,
} from "@mui/material";
import { getProvincesApi, getCitiesByProvincesApi } from "api/geoApi";
import * as geofire from "geofire-common";

const Ubicacion = ({ errors = {}, touched = {} }) => {
  const [center, setCenter] = useState({ lat: -31.4201, lng: -64.1888 }); // Córdoba, Argentina default
  const [markerPosition, setMarkerPosition] = useState(null);
  const { setFieldValue } = useFormikContext();
  const [provincias, setProvincias] = useState([]);
  const [ciudades, setCiudades] = useState([]);
  const [ciudad, setCiudad] = useState("");
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState("");
  const [provincia, setProvincia] = useState("");

  useEffect(() => {
    if (markerPosition) {
      const geopoint = new firebase.firestore.GeoPoint(
        markerPosition.lat,
        markerPosition.lng
      );
      setFieldValue("ubicacion.latlng", geopoint);
      const geoHash = geofire.geohashForLocation([markerPosition.lat, markerPosition.lng]);
      setFieldValue("ubicacion.geohash", geoHash);
    }
  }, [markerPosition, setFieldValue]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCenter(pos);
          setMarkerPosition(pos);
        },
        () => {
          // Geolocation denied or unavailable, use default Córdoba
        }
      );
    }
  }, []);

  useEffect(() => {
    async function fetchProvinces() {
      try {
        const result = await getProvincesApi();
        if (result && result.provincias) {
          setProvincias(result.provincias);
        }
      } catch (err) {
        console.error("Error fetching provinces:", err);
      }
    }
    fetchProvinces();
  }, []);

  const containerStyle = {
    width: "100%",
    height: "260px",
    borderRadius: "12px",
    border: "1px solid #E2E8F0",
  };

  const onClickMapHandler = (e) => {
    if (e && e.latLng) {
      setMarkerPosition({
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      });
    }
  };

  const handleCitiesChange = async (cityVal, provinceVal) => {
    setCiudad(cityVal);
    if (!cityVal || cityVal.length < 3 || !provinceVal) return;

    try {
      const result = await getCitiesByProvincesApi(provinceVal, cityVal);
      if (result && result.localidades) {
        const names = result.localidades.map((loc) => loc.nombre);
        setCiudades(["", ...names]);
      }
    } catch (err) {
      console.error("Error loading cities:", err);
    }
  };

  return (
    <Box sx={{ width: "100%", py: 2 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: 700, mb: 1, color: "#0F172A" }}>
        Ubicación Geográfica
      </Typography>
      <Typography variant="body2" align="center" sx={{ color: "#64748B", mb: 3 }}>
        Haz clic en el mapa para marcar la posición exacta de tu complejo deportivo.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box sx={{ borderRadius: 3, overflow: "hidden" }}>
            <LoadScript googleMapsApiKey={GOOGLE_MAP_KEY}>
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={markerPosition || center}
                zoom={13}
                onClick={onClickMapHandler}
              >
                {markerPosition && <Marker position={markerPosition} />}
              </GoogleMap>
            </LoadScript>
          </Box>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth size="small">
            <InputLabel id="provincia-select-label">Provincia</InputLabel>
            <Select
              required
              labelId="provincia-select-label"
              label="Provincia"
              name="ubicacion.provincia"
              value={provincia}
              onChange={(e) => {
                setCiudadSeleccionada("");
                setCiudad("");
                setFieldValue("ubicacion.ciudad", "");
                setCiudades([]);
                setFieldValue("ubicacion.provincia", e.target.value);
                setProvincia(e.target.value);
              }}
            >
              {provincias.map((prov) => (
                <MenuItem key={prov.id || prov.nombre} value={prov.nombre}>
                  {prov.nombre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Autocomplete
            size="small"
            value={ciudadSeleccionada}
            onChange={(_, newValue) => {
              setFieldValue("ubicacion.ciudad", newValue || "");
              setCiudadSeleccionada(newValue || "");
            }}
            disabled={!provincia}
            inputValue={ciudad}
            onInputChange={(_, value) => {
              handleCitiesChange(value, provincia);
            }}
            options={ciudades}
            renderInput={(params) => (
              <TextField {...params} label="Ciudad" required fullWidth />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Field
            name="ubicacion.calle"
            label="Calle"
            fullWidth
            size="small"
            required
            error={!!errors.calle && touched.calle}
            helperText={touched.calle ? errors.calle : null}
            as={TextField}
          />
        </Grid>

        <Grid item xs={6} sm={3}>
          <Field
            name="ubicacion.numero"
            label="Número"
            fullWidth
            size="small"
            required
            error={!!errors.numero && touched.numero}
            helperText={touched.numero ? errors.numero : null}
            as={TextField}
          />
        </Grid>

        <Grid item xs={6} sm={3}>
          <Field
            name="ubicacion.barrio"
            label="Barrio"
            fullWidth
            size="small"
            error={!!errors.barrio && touched.barrio}
            helperText={touched.barrio ? errors.barrio : null}
            as={TextField}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Ubicacion;