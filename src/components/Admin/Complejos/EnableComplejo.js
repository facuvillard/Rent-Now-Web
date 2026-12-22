import React, { useState } from "react";
import { Button, Typography, CircularProgress, Box, Stack } from "@mui/material";
import { habilitarComplejoApi } from "./../../../api/complejos";

export default function EnableComplejo({
  setOpen,
  setAlertCustomOpen,
  setAlertCustomType,
  setAlertCustomText,
  setReload,
  complejo,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAcept = async () => {
    setIsLoading(true);
    try {
      const result = await habilitarComplejoApi(complejo.id, complejo.habilitado);
      if (result.status === "OK") {
        setAlertCustomText(
          `El complejo ha sido ${!complejo.habilitado ? "habilitado" : "deshabilitado"} correctamente.`
        );
        setAlertCustomType("success");
        setAlertCustomOpen(true);
        setReload(true);
        setOpen(false);
      } else {
        setAlertCustomText(result.message);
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

  return (
    <Box sx={{ p: 1 }}>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        El complejo quedará{" "}
        <strong>
          {!complejo.habilitado
            ? "habilitado y podrá operar y recibir reservas en el sistema."
            : "deshabilitado y no aparecerá en las búsquedas ni recibirá reservas."}
        </strong>
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" color="inherit" onClick={() => setOpen(false)} disabled={isLoading}>
          Cancelar
        </Button>
        <Button
          color="primary"
          variant="contained"
          onClick={handleAcept}
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {isLoading ? "Procesando..." : "Confirmar"}
        </Button>
      </Stack>
    </Box>
  );
}
