import React from "react";
import { Container, Grid, Typography, Box, Card, CardContent, Stack } from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import StarRateIcon from "@mui/icons-material/StarRate";
import BarChartIcon from "@mui/icons-material/BarChart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import SpeedIcon from "@mui/icons-material/Speed";

const features = [
  {
    icon: <PeopleAltIcon fontSize="large" color="primary" />,
    title: "Llegá a más clientes",
    description: "Tus usuarios podrán ver ubicación, fotos, tipos de canchas y opiniones para reservar con facilidad desde la app.",
  },
  {
    icon: <CalendarMonthIcon fontSize="large" color="primary" />,
    title: "Calendario Organizado",
    description: "Los turnos se coordinan en tiempo real, admitiendo tanto reservas desde la app como turnos presenciales o telefónicos.",
  },
  {
    icon: <StarRateIcon fontSize="large" color="primary" />,
    title: "Valoraciones y Reseñas",
    description: "Conocé la opinión de tus deportistas sobre las canchas, servicios y atención para mejorar continuamente.",
  },
  {
    icon: <BarChartIcon fontSize="large" color="primary" />,
    title: "Estadísticas y Concurrencia",
    description: "Mapas de calor y gráficos de horarios pico, días más solicitados y canchas con mayor rendimiento económico.",
  },
  {
    icon: <LocalOfferIcon fontSize="large" color="primary" />,
    title: "Promociones y Tarifas",
    description: "Fijá precios dinámicos por turno y lanza promociones en horarios de menor concurrencia.",
  },
  {
    icon: <SpeedIcon fontSize="large" color="primary" />,
    title: "Rápido y Fácil de Usar",
    description: "Diseñado para administradores y dueños de complejos: reduce el tiempo de atención telefónica a cero.",
  },
];

export default function Features() {
  return (
    <Box id="Features" sx={{ py: 12, bgcolor: "#F8FAFC" }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Typography
            variant="overline"
            color="primary.main"
            fontWeight={800}
            letterSpacing={1.5}
          >
            VENTAJAS Y FUNCIONALIDADES
          </Typography>
          <Typography variant="h3" fontWeight={800} color="text.primary" sx={{ mt: 1 }}>
            Todo lo que tu predio deportivo necesita
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: "auto", mt: 1.5 }}>
            Simplificamos la operación diaria de tu complejo para que te enfoques en brindar la mejor experiencia.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feat) => (
            <Grid item xs={12} sm={6} md={4} key={feat.title}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  p: 3,
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.06)",
                  },
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box sx={{ mb: 2 }}>{feat.icon}</Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {feat.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    {feat.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}