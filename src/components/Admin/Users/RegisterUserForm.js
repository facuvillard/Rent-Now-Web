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
import { createUserApi } from "../../../api/usuarios";
import { ADMIN_APP, ADMIN_COMPLEJO } from "../../../constants/auth/roles";

export default function RegisterUserForm({
  setOpen,
  setReload,
  setAlertCustomOpen,
  setAlertCustomText,
  setAlertCustomType,
}) {
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState({
    nombres: "",
    apellidos: "",
    email: "",
    roles: [ADMIN_COMPLEJO],
    nroTelefono: "",
    provincia: "",
    ciudad: "",
    direccion: "",
    contraseña: "",
    repetirContraseña: "",
    habilitado: true,
  });

  useEffect(() => {
    setIsLoading(true);
    getProvincesApi()
      .then((response) => {
        if (response && response.provincias) {
          setProvinces(response.provincias);
        }
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const validateUserData = () => {
    if (
      !userData.nombres ||
      !userData.apellidos ||
      !userData.email ||
      !userData.nroTelefono ||
      !userData.provincia ||
      !userData.ciudad ||
      !userData.direccion ||
      !userData.contraseña ||
      !userData.repetirContraseña
    ) {
      setAlertCustomText("Todos los campos marcados con (*) son obligatorios.");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
      return false;
    }
    if (userData.contraseña !== userData.repetirContraseña) {
      setAlertCustomText("Las contraseñas no coinciden.");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
      return false;
    }
    if (userData.contraseña.length < 6) {
      setAlertCustomText("La contraseña debe tener al menos 6 caracteres.");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
      return false;
    }
    return true;
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!validateUserData()) return;

    setIsLoading(true);
    try {
      const result = await createUserApi(userData);
      if (result && result.status === "OK") {
        setAlertCustomText(result.message || "Usuario creado con éxito");
        setAlertCustomType("success");
        setAlertCustomOpen(true);
        setReload(true);
        setOpen(false);
      } else {
        setAlertCustomText(result.message || "Error al registrar usuario");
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

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleAddUser} sx={{ p: 1 }}>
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
            label="Rol de Usuario"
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
            type="tel"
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
            required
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
                required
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

        <Grid item xs={12} sm={6}>
          <TextField
            type="password"
            fullWidth
            required
            label="Contraseña"
            value={userData.contraseña}
            onChange={(e) => setUserData({ ...userData, contraseña: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            type="password"
            fullWidth
            required
            label="Repetir Contraseña"
            value={userData.repetirContraseña}
            onChange={(e) => setUserData({ ...userData, repetirContraseña: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button variant="outlined" color="inherit" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="contained" color="primary" type="submit">
              Crear Usuario
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
