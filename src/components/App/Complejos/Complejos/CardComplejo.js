import React from 'react';
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
} from '@mui/material';
import imgPlaceHolder from 'assets/img/image-placeholder.png';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Link } from 'react-router-dom';

const CardComplejo = ({ complejo }) => {
  const isEnabled = complejo.habilitado;
  const address = complejo.direccion || (
    complejo.ubicacion ? `${complejo.ubicacion.calle || ''} ${complejo.ubicacion.numero || ''}, ${complejo.ubicacion.ciudad || ''}` : 'Sin dirección especificada'
  );

  return (
    <Card
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        border: '1px solid #E2E8F0',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: isEnabled ? 'translateY(-4px)' : 'none',
          boxShadow: isEnabled ? '0 12px 24px -4px rgba(0,0,0,0.1)' : 'none',
        },
        opacity: isEnabled ? 1 : 0.8,
      }}
    >
      <CardActionArea
        component={isEnabled ? Link : 'div'}
        to={isEnabled ? `/app/complejos/${complejo.id}` : undefined}
        disabled={!isEnabled}
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="220"
            image={complejo.fotos && complejo.fotos[0] ? complejo.fotos[0] : imgPlaceHolder}
            alt={complejo.nombre}
            sx={{ objectFit: 'cover' }}
          />
          <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
            {isEnabled ? (
              <Chip
                size="small"
                icon={<CheckCircleOutlineIcon fontSize="small" />}
                label="Habilitado"
                sx={{
                  backgroundColor: 'rgba(16, 185, 129, 0.9)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  backdropFilter: 'blur(4px)',
                }}
              />
            ) : (
              <Chip
                size="small"
                icon={<LockOutlinedIcon fontSize="small" />}
                label="Deshabilitado"
                sx={{
                  backgroundColor: 'rgba(239, 68, 68, 0.9)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  backdropFilter: 'blur(4px)',
                }}
              />
            )}
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 1 }}>
            {complejo.nombre}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', color: '#64748B', gap: 0.5 }}>
            <LocationOnIcon fontSize="small" sx={{ color: '#F59E0B' }} />
            <Typography variant="body2" sx={{ color: '#64748B' }}>
              {address}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default CardComplejo;
