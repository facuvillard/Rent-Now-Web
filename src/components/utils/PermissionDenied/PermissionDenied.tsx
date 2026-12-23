import React from "react";
import { Typography, Paper, Box, Button } from "@mui/material";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { clearSession } from "auth/session";

const PermissionDenied = () => {
  const navigate = useNavigate();

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #E2E8F0',
        p: 6,
        textAlign: 'center',
        maxWidth: 500,
        mx: 'auto',
        my: 6,
        backgroundColor: '#FFFFFF',
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <SentimentVeryDissatisfiedIcon sx={{ fontSize: 64, color: '#EF4444' }} />
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#0F172A' }}>
          Acceso Restringido
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748B' }}>
          No tienes los permisos necesarios para acceder a esta sección.
        </Typography>
        <Button color="inherit" onClick={clearSession}>
          Cerrar sesión
        </Button>
        <Button
          variant="contained"
          color="primary"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          Volver atrás
        </Button>
      </Box>
    </Paper>
  );
};

export default PermissionDenied;
