import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Autocomplete,
  Box,
  Stack,
} from "@mui/material";
import { getProvincesApi, getCitiesByProvincesApi } from "../../../api/geoApi";
import { editUserApi } from "../../../api/usuarios";
import { ADMIN_APP, ADMIN_COMPLEJO } from "../../../constants/auth/roles";

export default function EditUserForm({
  setOpen,
  user,
  userId,
  setReload,
  setAlertCustomOpen,
  setAlertCustomType,
  setAlertCustomText,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [userData, setUserData] = useState({
    nombres: user.nombres || "",
    apellidos: user.apellidos || "",
    email: user.email || "",
    roles: user.roles || [ADMIN_COMPLEJO],
    nroTelefono: user.nroTelefono || "",
    provincia: user.provincia || "",
    ciudad: user.ciudad || "",
    direccion: user.direccion || "",
  });

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      getProvincesApi().catch(() => ({ provincias: [] })),
      user.provincia
        ? getCitiesByProvincesApi(user.provincia, user.ciudad).catch(() => ({ localidades: [] }))
        : Promise.resolve({ localidades: [] }),
    ]).then(([provResp, cityResp]) => {
      setProvinces(provResp.provincias || []);
      setCities(cityResp.localidades || []);
      setIsLoading(false);
    });
  }, [user.provincia, user.ciudad]);

  const handleCityTextField = async (e) => {
    if (e.target.value.length > 3 && userData.provincia) {
      try {
        const response = await getCitiesByProvincesApi(userData.provincia, e.target.value);
        if (response && response.localidades) {
          setCities(response.localidades);
        }
      } catch (err) {
        setCities([]);
      }
    }
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await editUserApi(userData, userId);
      if (result.status === "OK") {
        setAlertCustomText(result.message || "Usuario actualizado con éxito");
        setAlertCustomType("success");
        setAlertCustomOpen(true);
        setReload(true);
        setOpen(false);
      } else {
        setAlertCustomText(result.message || "Error al actualizar");
        setAlertCustomType("error");
        setAlertCustomOpen(true);
      }
    } catch (err) {
      setAlertCustomText(err.message || "Error inesperado");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleEditUser} sx={{ p: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Nombres"
            value={userData.nombres}
            onChange={(e) => setUserData({ ...userData, nombres: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Apellidos"
            value={userData.apellidos}
            onChange={(e) => setUserData({ ...userData, apellidos: e.target.value })}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            type="email"
            fullWidth
            required
            label="Email"
            value={userData.email}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Rol"
            select
            fullWidth
            value={userData.roles[0] || ADMIN_COMPLEJO}
            onChange={(e) => setUserData({ ...userData, roles: [e.target.value] })}
          >
            <MenuItem value={ADMIN_APP}>Administrador de Plataforma</MenuItem>
            <MenuItem value={ADMIN_COMPLEJO}>Administrador de Complejo</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Número de Teléfono"
            value={userData.nroTelefono}
            onChange={(e) => setUserData({ ...userData, nroTelefono: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Provincia"
            select
            fullWidth
            value={userData.provincia}
            onChange={(e) => setUserData({ ...userData, provincia: e.target.value, ciudad: "" })}
          >
            {provinces.map((prov) => (
              <MenuItem key={prov.id} value={prov.nombre}>
                {prov.nombre}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Autocomplete
            disabled={!userData.provincia}
            options={cities}
            getOptionLabel={(option) => option.nombre || option}
            inputValue={userData.ciudad}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Ciudad"
                onChange={handleCityTextField}
              />
            )}
            onInputChange={(e, inputValue) => {
              setUserData({ ...userData, ciudad: inputValue });
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            required
            label="Dirección"
            value={userData.direccion}
            onChange={(e) => setUserData({ ...userData, direccion: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button variant="outlined" color="inherit" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="contained" color="primary" type="submit">
              Guardar Cambios
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
