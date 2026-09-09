import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Stack,
  Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditNoteIcon from "@mui/icons-material/EditNote";
import CollectionsIcon from "@mui/icons-material/Collections";
import BasicData from "components/App/Espacios/EditEspacio/Sections/BasicData";
import Images from "components/App/Espacios/EditEspacio/Sections/Images";
import { getEspacioById } from "api/espacios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditEspacio() {
  const { idEspacio, idComplejo } = useParams();
  const navigate = useNavigate();
  const [espacio, setEspacio] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getEspacioById(idEspacio)
      .then((response) => {
        if (!isMounted) return;
        if (response.status === "OK") {
          setEspacio(response.data);
        } else {
          setError(response.message || "No se pudo cargar el espacio.");
        }
        setIsLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message);
        setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [idEspacio]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (error || !espacio) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || "Espacio no encontrado"}
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          variant="contained"
          onClick={() => navigate(`/app/complejos/${idComplejo}/espacios`)}
        >
          Volver a Espacios
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Editar Cancha: {espacio.nombre}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Modifica los detalles, precios y fotos del espacio deportivo.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/app/complejos/${idComplejo}/espacios`)}
          sx={{ borderRadius: 2 }}
        >
          Volver
        </Button>
      </Box>

      <Stack spacing={2}>
        {/* Datos Básicos */}
        <Accordion defaultExpanded sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <EditNoteIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Datos Básicos y Tarifas
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <BasicData espacio={espacio} />
          </AccordionDetails>
        </Accordion>

        {/* Fotos */}
        <Accordion defaultExpanded sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <CollectionsIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Fotos del Espacio
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <Images fotos={espacio.foto || []} />
          </AccordionDetails>
        </Accordion>
      </Stack>

      <Box display="flex" justifyContent="center" mt={4}>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/app/complejos/${idComplejo}/espacios`)}
          sx={{ px: 4, py: 1.2, borderRadius: 2 }}
        >
          Volver a Mis Espacios
        </Button>
      </Box>
    </Container>
  );
}
