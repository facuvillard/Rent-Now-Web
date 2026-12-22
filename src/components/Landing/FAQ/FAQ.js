import React from "react";
import {
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import StadiumIcon from "@mui/icons-material/Stadium";
import StarRateIcon from "@mui/icons-material/StarRate";

const preguntasTurnos = [
  {
    id: 1,
    pregunta: "¿Cómo se agendan los turnos en el calendario?",
    respuesta:
      "Cuando los deportistas eligen cancha y horario desde la app móvil, recibes una solicitud inmediata para aprobarla o cancelarla con un solo click. Además, puedes cargar turnos manuales o fijos telefónicos en cualquier momento.",
  },
  {
    id: 2,
    pregunta: "¿Qué pasa si un usuario reserva y no asiste?",
    respuesta:
      "El sistema te permite marcar la reserva como 'Sin concurrencia'. Esto impacta en la reputación del usuario y puede suspender temporalmente su capacidad de reservar.",
  },
  {
    id: 3,
    pregunta: "¿Se pueden configurar turnos fijos semanales?",
    respuesta:
      "Sí, puedes agendar turnos fijos para clientes habituales que se repiten todas las semanas de forma automática.",
  },
];

const preguntasComplejo = [
  {
    id: 4,
    pregunta: "¿Puedo administrar varios complejos desde la misma cuenta?",
    respuesta:
      "Totalmente. RentNow permite que un mismo dueño o administrador gestione múltiples predios, canchas y sucursales con una única cuenta.",
  },
  {
    id: 5,
    pregunta: "¿Cómo configuro las canchas y precios por hora?",
    respuesta:
      "Desde la sección 'Espacios' puedes crear cada cancha, seleccionar el deporte (Fútbol 5/7/11, Pádel, Tenis, etc.), tipo de piso, iluminación y definir el precio del turno.",
  },
];

const preguntasValoraciones = [
  {
    id: 6,
    pregunta: "¿Los clientes pueden dejar opiniones sobre el predio?",
    respuesta:
      "Sí, una vez concluido el turno los usuarios pueden calificar de 1 a 5 estrellas y dejar un comentario sobre el estado de la cancha, vestuarios y atención.",
  },
];

export default function FAQ() {
  return (
    <Box id="FAQ" sx={{ py: 12, bgcolor: "#FFFFFF" }}>
      <Container maxWidth="md">
        <Box textAlign="center" mb={6}>
          <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing={1.5}>
            RESOLVÉ TUS DUDAS
          </Typography>
          <Typography variant="h3" fontWeight={800} color="text.primary" sx={{ mt: 1 }}>
            Preguntas Frecuentes
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, mx: "auto", mt: 1.5 }}>
            Respuestas a las preguntas más habituales sobre la gestión de complejos en RentNow.
          </Typography>
        </Box>

        {/* Turnos Section */}
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2, mt: 4 }}>
          <EventAvailableIcon color="primary" />
          <Typography variant="h6" fontWeight={700}>
            Turnos y Reservas
          </Typography>
        </Stack>
        {preguntasTurnos.map((item) => (
          <Accordion
            key={item.id}
            sx={{
              mb: 1.5,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>{item.pregunta}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                {item.respuesta}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Complejos Section */}
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2, mt: 4 }}>
          <StadiumIcon color="primary" />
          <Typography variant="h6" fontWeight={700}>
            Complejos y Canchas
          </Typography>
        </Stack>
        {preguntasComplejo.map((item) => (
          <Accordion
            key={item.id}
            sx={{
              mb: 1.5,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>{item.pregunta}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                {item.respuesta}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Valoraciones Section */}
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2, mt: 4 }}>
          <StarRateIcon color="primary" />
          <Typography variant="h6" fontWeight={700}>
            Calificaciones y Reputación
          </Typography>
        </Stack>
        {preguntasValoraciones.map((item) => (
          <Accordion
            key={item.id}
            sx={{
              mb: 1.5,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>{item.pregunta}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                {item.respuesta}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}