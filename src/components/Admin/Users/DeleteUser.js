import React, { useState } from "react";
import { Button, Typography, CircularProgress, Box, Stack } from "@mui/material";
import { deleteUserApi } from "../../../api/usuarios";

export default function DeleteUser({
  setOpen,
  userId,
  setReload,
  setAlertCustomOpen,
  setAlertCustomText,
  setAlertCustomType,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleUserDelete = async () => {
    setIsLoading(true);
    try {
      const result = await deleteUserApi(userId);
      if (result.status === "OK") {
        setAlertCustomText(result.message || "Usuario eliminado con éxito.");
        setAlertCustomType("success");
        setAlertCustomOpen(true);
        setReload(true);
        setOpen(false);
      } else {
        setAlertCustomText(result.message || "Error al eliminar usuario.");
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
        ¿Estás seguro de que deseas eliminar a este usuario? Una vez eliminado no podrá acceder al sistema ni gestionar complejos.
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" color="inherit" onClick={() => setOpen(false)} disabled={isLoading}>
          Cancelar
        </Button>
        <Button
          color="error"
          variant="contained"
          onClick={handleUserDelete}
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {isLoading ? "Eliminando..." : "Sí, Eliminar"}
        </Button>
      </Stack>
    </Box>
  );
}
