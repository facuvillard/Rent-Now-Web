import { Alert, Box, CircularProgress } from '@mui/material';

export default function Loading({ error }: { error?: string }) {
  if (error) return <Alert severity="error" sx={{ my: 2 }}>{error}</Alert>;
  return (
    <Box display="flex" justifyContent="center" py={8}>
      <CircularProgress color="primary" aria-label="Cargando" />
    </Box>
  );
}
