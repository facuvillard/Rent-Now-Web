import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  CircularProgress,
  Box,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { getClienteByNumeroTelefono } from "api/complejos";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";

export default function RegisterCliente({
  setEsClienteNuevo,
  esClienteNuevo,
  idComplejo,
  setReserva,
  reserva,
}) {
  const [numTelefono, setNumTelefono] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [encontroCliente, setEncontroCliente] = useState(false);

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");

  useEffect(() => {
    setEncontroCliente(false);
    setNumTelefono("");
    setReserva((prev) => ({
      ...prev,
      cliente: { nombre: "", apellido: "", numTelefono: "" },
    }));
  }, [esClienteNuevo, setReserva]);

  const buscarCliente = async () => {
    if (!numTelefono) return;
    setIsSearching(true);
    try {
      const resp = await getClienteByNumeroTelefono(idComplejo, numTelefono);
      if (resp.status === "OK" && resp.data?.length > 0) {
        const cliente = resp.data[0];
        setReserva((prev) => ({
          ...prev,
          cliente: {
            nombre: cliente.nombre,
            apellido: cliente.apellido,
            numTelefono: cliente.numTelefono,
            id: cliente.id,
          },
        }));
        setEncontroCliente(true);
        setAlertCustomText("¡Cliente encontrado y seleccionado!");
        setAlertCustomType("success");
      } else {
        setEncontroCliente(false);
        setAlertCustomText("No se encontró ningún cliente con ese teléfono. Marca 'Nuevo Cliente' para registrarlo.");
        setAlertCustomType("warning");
      }
    } catch (err) {
      setAlertCustomText("Error al buscar cliente: " + err.message);
      setAlertCustomType("error");
    } finally {
      setIsSearching(false);
      setAlertCustomOpen(true);
    }
  };

  const onChangeNumTelefono = (e) => {
    if (encontroCliente) {
      setEncontroCliente(false);
      setReserva((prev) => ({
        ...prev,
        cliente: { nombre: "", apellido: "", numTelefono: "" },
      }));
    }
    setNumTelefono(e.target.value);
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Box display="flex" justifyContent="center" mb={2}>
        <FormControlLabel
          control={
            <Checkbox
              checked={esClienteNuevo}
              onChange={(e) => setEsClienteNuevo(e.target.checked)}
              color="primary"
            />
          }
          label={
            <Typography fontWeight={600} color="primary.main">
              Registrar como Cliente Nuevo
            </Typography>
          }
        />
      </Box>

      {!esClienteNuevo ? (
        <Grid container spacing={3} justifyContent="center" alignItems="center">
          <Grid item xs={12} sm={4}>
            <TextField
              disabled={isSearching}
              fullWidth
              required
              label="Buscar por Teléfono"
              placeholder="Ej: 3511234567"
              value={numTelefono}
              helperText="Sin 0 y sin 15"
              onChange={onChangeNumTelefono}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  buscarCliente();
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      disabled={isSearching || !numTelefono}
                      onClick={buscarCliente}
                      color="primary"
                    >
                      {isSearching ? <CircularProgress size={20} /> : <SearchIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Nombre"
              value={reserva.cliente?.nombre || ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Apellido"
              value={reserva.cliente?.apellido || ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>
        </Grid>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              required
              label="Teléfono Móvil *"
              placeholder="Ej: 3511234567"
              helperText="Sin 0 y sin 15"
              value={reserva.cliente?.numTelefono || ""}
              onChange={(e) => {
                setReserva((prev) => ({
                  ...prev,
                  cliente: { ...prev.cliente, numTelefono: e.target.value },
                }));
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              required
              label="Nombre *"
              value={reserva.cliente?.nombre || ""}
              onChange={(e) => {
                setReserva((prev) => ({
                  ...prev,
                  cliente: { ...prev.cliente, nombre: e.target.value },
                }));
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              required
              label="Apellido *"
              value={reserva.cliente?.apellido || ""}
              onChange={(e) => {
                setReserva((prev) => ({
                  ...prev,
                  cliente: { ...prev.cliente, apellido: e.target.value },
                }));
              }}
            />
          </Grid>
        </Grid>
      )}

      <AlertCustom
        type={alertCustomType}
        text={alertCustomText}
        open={alertCustomOpen}
        setOpen={setAlertCustomOpen}
      />
    </Box>
  );
}
