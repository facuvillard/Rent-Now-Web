import React from "react";
import { Container, Grid, Typography, Button, Box, Stack } from "@mui/material";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import AboutImg from "../../../assets/img/logos/logo-amarillo.png";

export default function About() {
  return (
    <Box id="About" sx={{ py: 12, bgcolor: "#FFFFFF" }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={5} textAlign="center">
            <Box
              component="img"
              src={AboutImg}
              alt="RentNow Logo"
              sx={{
                maxWidth: 320,
                width: "100%",
                filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.1))",
              }}
            />
          </Grid>
          <Grid item xs={12} md={7}>
            <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing={1.5}>
              SOBRE NOSOTROS
            </Typography>
            <Typography variant="h3" fontWeight={800} color="text.primary" sx={{ mt: 1, mb: 3 }}>
              Diseñado en Córdoba para revolucionar el deporte
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph lineHeight={1.8}>
              Somos un equipo apasionado por el deporte y la tecnología. Creamos <strong>RentNow</strong> para resolver los problemas reales de los predios: teléfonos colapsados por mensajes de WhatsApp, planillas de papel extraviadas y canchas vacías en horarios muertos.
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph lineHeight={1.8}>
              Con RentNow tu predio cuenta con visibilidad 24/7, confirmación automatizada de turnos y fidelización de jugadores a través de una experiencia moderna e intuitiva.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<ContactMailIcon />}
              href="#Contacto"
              sx={{ mt: 2, px: 4, py: 1.2, borderRadius: 2, fontWeight: 700 }}
            >
              Contactanos y Sumate
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}