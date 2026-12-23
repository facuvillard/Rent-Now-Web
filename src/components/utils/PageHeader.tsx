import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Box, IconButton, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

/** Título de la pantalla, con la vuelta a la izquierda y la acción principal a la derecha. */
export default function PageHeader({ title, back, action }: { title: string; back?: string; action?: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 2, minHeight: 44 }}>
      {back && <IconButton component={Link} to={back} edge="start" aria-label="Volver"><ArrowBackIcon /></IconButton>}
      <Typography variant="h1" sx={{ mr: 'auto' }}>{title}</Typography>
      {action}
    </Box>
  );
}
