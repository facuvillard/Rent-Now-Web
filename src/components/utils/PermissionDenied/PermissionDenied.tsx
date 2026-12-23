import { Button, Card, Container, Typography } from '@mui/material';
import { clearSession } from 'auth/session';

export default function PermissionDenied() {
  return (
    <Container component="main" maxWidth="xs" sx={{ py: 6 }}>
      <Card sx={{ p: 3 }}>
        <Typography variant="h1" sx={{ mb: 1 }}>No tenés acceso</Typography>
        <Typography sx={{ mb: 2 }}>Tu cuenta no puede entrar a esta pantalla. Ingresá con otra cuenta.</Typography>
        <Button fullWidth variant="contained" onClick={clearSession}>Cerrar sesión</Button>
      </Card>
    </Container>
  );
}
