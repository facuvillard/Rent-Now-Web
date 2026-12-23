import React, { useState } from 'react';
import { Typography, Button, Paper, Box, Alert } from '@mui/material';
import successImage from '../../../../assets/img/register-success-image.png';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import * as Routes from 'constants/routes';

export const RegisterSuccessComplejo = ({ name }: { name: string }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 4,
        border: '1px solid #E2E8F0',
        p: { xs: 3, sm: 6 },
        textAlign: 'center',
        backgroundColor: '#FFFFFF',
        maxWidth: 600,
        mx: 'auto',
        my: 4,
      }}
    >
      <CheckCircleIcon sx={{ fontSize: 64, color: '#10B981', mb: 2 }} />

      <Typography variant="h4" sx={{ fontWeight: 800, color: '#0F172A', mb: 1 }}>
        ¡Felicitaciones!
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.secondary', mb: 3 }}>
        Tu complejo "{name}" fue registrado con éxito
      </Typography>

      <Box
        component="img"
        src={successImage}
        alt="Registro Exitoso"
        sx={{
          maxHeight: 200,
          maxWidth: '100%',
          objectFit: 'contain',
          mb: 3,
        }}
      />

      <Alert severity="warning" sx={{ mb: 4, textAlign: 'left' }}>
        Tu complejo permanecerá en estado <strong>Deshabilitado</strong> de forma preventiva hasta que el equipo de administración de Rent Now valide y apruebe la solicitud de alta.
      </Alert>

      <Button
        component={Link}
        to={Routes.COMPLEJOS}
        variant="contained"
        color="primary"
        endIcon={<ArrowForwardIcon />}
        sx={{ px: 4, py: 1.2, fontWeight: 700 }}
      >
        Ir a mis Complejos
      </Button>
    </Paper>
  );
};

export default RegisterSuccessComplejo;
