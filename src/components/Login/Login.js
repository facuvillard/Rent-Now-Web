import React, { useState, useContext, useEffect } from "react";
import {
  Box,
  Grid,
  Paper,
  Avatar,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  Alert,
  Collapse,
  CircularProgress,
  Link,
  Stack,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CloseIcon from "@mui/icons-material/Close";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { useFormik } from "formik";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { AuthContext } from "../../Auth/Auth";
import * as Roles from "../../constants/auth/roles";
import * as Routes from "../../constants/routes";
import loginImg from "../../assets/img/login-img.jpg";
import { recoverAndResetPassword, signIn } from "../../api/auth";

export default function Login() {
  const [loginError, setLoginError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { userRoles } = useContext(AuthContext);

  const [alertConst, setAlertConst] = useState({
    severity: "success",
    text: "",
    open: false,
  });

  useEffect(() => {
    if (userRoles && userRoles.length > 0) {
      if (userRoles[0] === Roles.ADMIN_APP) {
        navigate(Routes.USUARIOS);
      } else if (userRoles[0] === Roles.ADMIN_COMPLEJO) {
        navigate(Routes.COMPLEJOS);
      }
    }
  }, [userRoles, navigate]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      setIsLoading(true);
      setLoginError(false);
      try {
        const response = await signIn(values.email, values.password);
        if (response.status !== "OK") {
          setLoginError(true);
        }
      } catch (err) {
        setLoginError(true);
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleClickRecoverAndResetPassword = async (email) => {
    if (!email) {
      setAlertConst({
        open: true,
        text: "Por favor ingresa tu email en el campo superior primero.",
        severity: "warning",
      });
      return;
    }
    const result = await recoverAndResetPassword(email);
    if (result.status === "OK") {
      setAlertConst({
        open: true,
        text: "Se ha enviado un correo con instrucciones para restablecer tu contraseña.",
        severity: "success",
      });
    } else {
      setAlertConst({
        open: true,
        text: "No se pudo enviar el correo de recuperación. Verifica la dirección.",
        severity: "error",
      });
    }
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      {/* Visual side banner */}
      <Grid
        item
        xs={false}
        sm={4}
        md={7}
        sx={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(${loginImg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          color: "white",
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ bgcolor: "primary.main", color: "primary.contrastText" }}>
            <SportsSoccerIcon />
          </Avatar>
          <Typography variant="h5" fontWeight={800} letterSpacing={0.5}>
            RentNow
          </Typography>
        </Stack>
        <Box>
          <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>
            Gestiona tus canchas y reservas deportivas
          </Typography>
          <Typography variant="h6" fontWeight={400} color="grey.300">
            La plataforma líder para predios, clubes y complejos deportivos.
          </Typography>
        </Box>
        <Typography variant="body2" color="grey.400">
          © {new Date().getFullYear()} RentNow Web. Todos los derechos reservados.
        </Typography>
      </Grid>

      {/* Form side */}
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Box sx={{ my: 8, mx: 4, width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Avatar sx={{ m: 1, bgcolor: "primary.main", width: 52, height: 52 }}>
            <LockOutlinedIcon fontSize="medium" />
          </Avatar>
          <Typography component="h1" variant="h5" fontWeight={700}>
            Iniciar Sesión
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
            Accede a tu panel de administración de complejos
          </Typography>

          <Box component="form" onSubmit={formik.handleSubmit} sx={{ width: "100%" }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Correo Electrónico"
              name="email"
              autoComplete="email"
              autoFocus
              value={formik.values.email}
              onChange={formik.handleChange}
            />

            <FormControl variant="outlined" fullWidth margin="normal" required>
              <InputLabel htmlFor="password">Contraseña</InputLabel>
              <OutlinedInput
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formik.values.password}
                onChange={formik.handleChange}
                autoComplete="current-password"
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="mostrar contraseña"
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Contraseña"
              />
            </FormControl>

            {loginError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                Usuario y/o contraseña incorrectos.
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={isLoading}
              sx={{ mt: 3, mb: 2, py: 1.2, borderRadius: 2, fontWeight: 700 }}
            >
              {isLoading ? <CircularProgress size={24} color="inherit" /> : "Ingresar a RentNow"}
            </Button>

            <Grid container spacing={1} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <Link
                  component="button"
                  type="button"
                  variant="body2"
                  onClick={() => handleClickRecoverAndResetPassword(formik.values.email)}
                  underline="hover"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </Grid>
              <Grid item xs={12} sm={6} textAlign={{ sm: "right" }}>
                <Link component={RouterLink} to="/contacto" variant="body2" underline="hover">
                  ¿Nuevo complejo? Contáctanos
                </Link>
              </Grid>
            </Grid>

            <Collapse in={alertConst.open} sx={{ mt: 2 }}>
              <Alert
                severity={alertConst.severity}
                action={
                  <IconButton
                    size="small"
                    color="inherit"
                    onClick={() => setAlertConst((prev) => ({ ...prev, open: false }))}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                }
              >
                {alertConst.text}
              </Alert>
            </Collapse>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}
