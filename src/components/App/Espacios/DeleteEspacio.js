import React, { useState } from "react";
import {
  Button,
  Grid,
  CircularProgress,
  Typography,
  Box,
  Stack,
  Alert,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { bajaEspacioApi } from "api/espacios";
import { useParams } from "react-router-dom";

export default function DeleteEspacio({
  espacio,
  setOpenModal,
  setOpenAlert,
  setAlertContent,
  setAlertType,
  setIsLoading: setParentLoading,
}) {
  const { idComplejo } = useParams();
  const [loading, setLoading] = useState(false);

  const eliminarEspacio = async () => {
    setLoading(true);
    try {
      const response = await bajaEspacioApi(espacio, idComplejo);
      if (response.status === "OK") {
        setAlertType("success");
        setAlertContent("Se ha eliminado el espacio con éxito");
        setOpenAlert(true);
        if (setParentLoading) setParentLoading(true);
        setOpenModal(false);
      } else {
        setAlertType("error");
        setAlertContent(response.message || "Se ha producido un error al eliminar el espacio");
        setOpenAlert(true);
        setOpenModal(false);
      }
    } catch (err) {
      setAlertType("error");
      setAlertContent(err.message || "Error de conexión");
      setOpenAlert(true);
      setOpenModal(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 1 }}>
      <Alert severity="warning" icon={<WarningAmberIcon />} sx={{ mb: 2 }}>
        Esta acción es irreversible.
      </Alert>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        El espacio <strong>{espacio?.nombre}</strong> quedará eliminado del catálogo público y todas sus futuras reservas se marcarán como canceladas.
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button
          variant="outlined"
          color="inherit"
          disabled={loading}
          onClick={() => setOpenModal(false)}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          color="error"
          disabled={loading}
          onClick={eliminarEspacio}
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {loading ? "Eliminando..." : "Sí, Eliminar"}
        </Button>
      </Stack>
    </Box>
  );
}
