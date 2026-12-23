import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { errorMessage, forgotPassword, login } from 'api';
import { useAuth } from 'auth/AuthProvider';
import { saveSession } from 'auth/session';
import PasswordField from 'components/utils/PasswordField';
import * as Routes from 'constants/routes';
import { WHATSAPP_URL } from 'constants/support';
import AuthPage from './AuthPage';

export default function Login() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ severity: 'success' | 'error' | 'warning'; text: string }>();

  if (user) return <Navigate to={user.role === 'ADMIN' ? Routes.USUARIOS : Routes.COMPLEJOS} replace />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice(undefined);
    try {
      saveSession(await login(email, password));
    } catch (e) {
      setNotice({ severity: 'error', text: errorMessage(e) });
      setBusy(false);
    }
  };

  const recover = async () => {
    if (!email) return setNotice({ severity: 'warning', text: 'Escribí tu email arriba y volvé a tocar el botón.' });
    try {
      await forgotPassword(email);
      setNotice({ severity: 'success', text: 'Si el email está registrado, te enviamos un enlace para definir una contraseña nueva.' });
    } catch (e) {
      setNotice({ severity: 'error', text: errorMessage(e) });
    }
  };

  return (
    <AuthPage title="Ingresar">
      <Typography sx={{ color: 'text.secondary' }}>Administrá tus canchas y reservas.</Typography>
      {notice && <Alert severity={notice.severity} sx={{ mt: 2 }}>{notice.text}</Alert>}
      <Box component="form" noValidate onSubmit={submit}>
        <TextField margin="normal" fullWidth type="email" label="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField label="Contraseña" value={password} onChange={setPassword} />
        <Button type="submit" fullWidth variant="contained" disabled={busy} sx={{ mt: 2 }}>Ingresar</Button>
      </Box>
      <Button fullWidth onClick={recover} sx={{ mt: 1 }}>¿Olvidaste tu contraseña?</Button>
      {WHATSAPP_URL && <Button fullWidth href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Ayuda por WhatsApp</Button>}
    </AuthPage>
  );
}
