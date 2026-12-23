import { useState, type FormEvent } from 'react';
import { Link as RouterLink, Navigate } from 'react-router-dom';
import {
  Alert, Avatar, Box, Button, CircularProgress, Grid, IconButton, InputAdornment, Link, Paper, Stack, TextField, Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { errorMessage, forgotPassword, googleLogin, login, type Session } from 'api';
import { useAuth } from 'auth/AuthProvider';
import { saveSession } from 'auth/session';
import fondo from 'assets/img/login-img.jpg';
import * as Routes from 'constants/routes';
import GoogleButton from './GoogleButton';

export default function Login() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error' | 'warning'; text: string }>();

  if (user) return <Navigate to={user.role === 'ADMIN' ? Routes.USUARIOS : Routes.COMPLEJOS} replace />;

  const signIn = async (session: Promise<Session>) => {
    setBusy(true);
    setNotice(undefined);
    try {
      saveSession(await session);
    } catch (e) {
      setNotice({ type: 'error', text: errorMessage(e) });
      setBusy(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void signIn(login(email, password));
  };

  const recover = async () => {
    if (!email) return setNotice({ type: 'warning', text: 'Escribí tu email en el campo de arriba primero.' });
    try {
      await forgotPassword(email);
      setNotice({ type: 'success', text: 'Si el email está registrado, te enviamos un enlace para definir una contraseña nueva.' });
    } catch (e) {
      setNotice({ type: 'error', text: errorMessage(e) });
    }
  };

  return (
    <Grid container component="main" sx={{ minHeight: '100vh' }}>
      <Grid
        item
        xs={false}
        sm={4}
        md={7}
        sx={{
          display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 5, color: '#fff',
          backgroundImage: `linear-gradient(rgba(15,23,42,0.75), rgba(15,23,42,0.85)), url(${fondo})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
            <SportsSoccerIcon />
          </Avatar>
          <Typography variant="h5" fontWeight={800}>RentNow</Typography>
        </Stack>
        <Box>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>Gestiona tus canchas y reservas deportivas</Typography>
          <Typography variant="h6" fontWeight={400} color="grey.300">La plataforma líder para predios, clubes y complejos deportivos.</Typography>
        </Box>
        <Typography variant="body2" color="grey.400">© {new Date().getFullYear()} RentNow Web. Todos los derechos reservados.</Typography>
      </Grid>
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ my: 8, mx: 4, width: '100%', maxWidth: 440, textAlign: 'center' }}>
          <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: 'primary.main', width: 52, height: 52 }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5" fontWeight={700}>Iniciar Sesión</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>Accede a tu panel de administración de complejos</Typography>
          <Box component="form" onSubmit={submit}>
            <TextField margin="normal" required fullWidth type="email" label="Correo Electrónico" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Contraseña"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton aria-label="mostrar u ocultar" onClick={() => setShowPassword((v) => !v)} edge="end">
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {notice && <Alert severity={notice.type} sx={{ mt: 2, textAlign: 'left' }}>{notice.text}</Alert>}
            <Button type="submit" fullWidth variant="contained" size="large" disabled={busy} sx={{ mt: 3 }}>
              {busy ? <CircularProgress size={24} color="inherit" /> : 'Ingresar a RentNow'}
            </Button>
          </Box>
          <GoogleButton onToken={(token) => void signIn(googleLogin(token))} />
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1} sx={{ mt: 2 }}>
            <Link component="button" type="button" variant="body2" underline="hover" onClick={recover}>¿Olvidaste tu contraseña?</Link>
            <Link component={RouterLink} to="/#Contacto" variant="body2" underline="hover">¿Nuevo complejo? Contáctanos</Link>
          </Stack>
        </Box>
      </Grid>
    </Grid>
  );
}
