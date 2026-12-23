import { Alert, Box, CircularProgress } from '@mui/material';

export default function Loading({ error }: { error?: string }) {
  if (error) return <Alert severity="error">{error}</Alert>;
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
      <CircularProgress aria-label="Cargando" />
    </Box>
  );
}
