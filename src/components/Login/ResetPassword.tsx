import { useState, type FormEvent } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { Alert, Box, Button, Container, Paper, TextField, Typography } from '@mui/material';
import { errorMessage, resetPassword } from 'api';
import { LOGIN } from 'constants/routes';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (password !== repeat) return setError('Las contraseñas no coinciden.');
    setBusy(true);
    setError('');
    try {
      await resetPassword(token!, password);
      setDone(true);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 8 }}>
      <Paper elevation={4} sx={{ p: 4 }}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
          Nueva contraseña
        </Typography>
        {done ? (
          <Alert severity="success">Contraseña actualizada. Ya podés ingresar.</Alert>
        ) : !token ? (
          <Alert severity="error">El enlace no es válido. Pedí uno nuevo desde el ingreso.</Alert>
        ) : (
          <Box component="form" onSubmit={submit} noValidate>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField margin="normal" fullWidth type="password" label="Contraseña nueva" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <TextField margin="normal" fullWidth type="password" label="Repetí la contraseña" autoComplete="new-password" value={repeat} onChange={(e) => setRepeat(e.target.value)} />
            <Button type="submit" fullWidth variant="contained" disabled={busy} sx={{ mt: 2 }}>
              Guardar
            </Button>
          </Box>
        )}
        <Button component={RouterLink} to={LOGIN} fullWidth sx={{ mt: 2 }}>
          Ir al ingreso
        </Button>
      </Paper>
    </Container>
  );
}
