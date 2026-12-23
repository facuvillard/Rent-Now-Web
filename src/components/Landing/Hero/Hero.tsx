import React from "react";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import LoginIcon from "@mui/icons-material/Login";
import heroBgImage from "../../../assets/img/Landing/landing-image.jpg";
import { Link as RouterLink } from "react-router-dom";

export default function Hero() {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.75)), url(${heroBgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#FFFFFF",
        textAlign: "center",
        pt: 10,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h2"
          component="h1"
          fontWeight={900}
          sx={{
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            lineHeight: 1.15,
            mb: 2,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Potenciá tu Complejo Deportivo con{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            RentNow
          </Box>
        </Typography>

        <Typography
          variant="h5"
          color="grey.300"
          sx={{
            maxWidth: 680,
            mx: "auto",
            mb: 5,
            fontWeight: 400,
            fontSize: { xs: "1.1rem", sm: "1.3rem" },
          }}
        >
          La solución integral para la gestión de turnos, canchas, estadísticas de ocupación y clientes en tiempo real.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          alignItems="center"
        >
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={RouterLink}
            to="/login"
            startIcon={<LoginIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1.05rem",
              borderRadius: 3,
              fontWeight: 700,
              boxShadow: "0 8px 24px rgba(245, 158, 11, 0.3)",
            }}
          >
            Acceder al Panel
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="#Features"
            endIcon={<ArrowDownwardIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "1.05rem",
              borderRadius: 3,
              color: "#FFFFFF",
              borderColor: "rgba(255,255,255,0.4)",
              "&:hover": {
                borderColor: "#FFFFFF",
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            Conocer Beneficios
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}