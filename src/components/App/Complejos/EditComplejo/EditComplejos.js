import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Stack,
  Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditNoteIcon from "@mui/icons-material/EditNote";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ScheduleIcon from "@mui/icons-material/Schedule";
import CollectionsIcon from "@mui/icons-material/Collections";
import SettingsIcon from "@mui/icons-material/Settings";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";
import { getComplejosById } from "../../../../api/complejos";
import BasicData from "components/App/Complejos/EditComplejo/Sections/BasicData/BasicData";
import Location from "components/App/Complejos/EditComplejo/Sections/Location/Location";
import Days from "components/App/Complejos/EditComplejo/Sections/DaysAndSchedule/Days";
import ImageVisualizer from "components/App/Complejos/EditComplejo/Sections/Images/ImageVisualizer";
import ReservasParameters from "components/App/Complejos/EditComplejo/Sections/ReservasParameters/ReservasParameters";
import DeleteComplejo from "components/App/Complejos/EditComplejo/Sections/DeleteComplejoRequest/DeleteComplejo";

const EditComplejos = () => {
  const [complejo, setComplejo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { idComplejo } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    getComplejosById(idComplejo)
      .then((response) => {
        if (!isMounted) return;
        if (response.status === "OK") {
          setComplejo(response.data);
        } else {
          setError(response.message || "No se pudo cargar la información del complejo.");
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
  }, [idComplejo]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (error || !complejo) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || "Complejo no encontrado"}
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          variant="contained"
          onClick={() => navigate(`/app/complejos`)}
        >
          Volver al listado
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Editar Complejo: {complejo.nombre}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Modifica la información, ubicación, fotos y reglas de tu predio deportivo.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/app/complejos/${idComplejo}`)}
          sx={{ borderRadius: 2 }}
        >
          Volver
        </Button>
      </Box>

      <Stack spacing={2}>
        {/* Basic Data */}
        <Accordion defaultExpanded sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <EditNoteIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Datos Básicos
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <BasicData
              complejo={{
                nombre: complejo.nombre || "",
                email: complejo.email || "",
                telefono: complejo.telefono || "",
                instagram: complejo.redes?.instagram || "",
                facebook: complejo.redes?.facebook || "",
                twitter: complejo.redes?.twitter || "",
              }}
            />
          </AccordionDetails>
        </Accordion>

        {/* Ubicación */}
        <Accordion sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <LocationOnIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Ubicación
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <Location
              complejo={{
                barrio: complejo.ubicacion?.barrio || "",
                calle: complejo.ubicacion?.calle || "",
                ciudad: complejo.ubicacion?.ciudad || "",
                latitud: complejo.ubicacion?.latlng?.latitude || 0,
                longitud: complejo.ubicacion?.latlng?.longitude || 0,
                numero: complejo.ubicacion?.numero || "",
                provincia: complejo.ubicacion?.provincia || "",
              }}
            />
          </AccordionDetails>
        </Accordion>

        {/* Días y Horarios */}
        <Accordion sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <ScheduleIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Días y Horarios de Atención
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <Days horarios={complejo.horarios || {}} />
          </AccordionDetails>
        </Accordion>

        {/* Fotos */}
        <Accordion sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <CollectionsIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Galería de Fotos
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <ImageVisualizer fotos={complejo.fotos || []} />
          </AccordionDetails>
        </Accordion>

        {/* Parámetros de Reserva */}
        <Accordion sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <SettingsIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Configuración de Reservas
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <ReservasParameters parametrosReserva={complejo.parametrosReserva || {}} />
          </AccordionDetails>
        </Accordion>

        {/* Baja del Complejo */}
        <Accordion sx={{ borderRadius: 2, "&:before": { display: "none" }, border: "1px solid", borderColor: "divider" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <WarningAmberIcon color="error" />
              <Typography variant="h6" fontWeight={600} color="error.main">
                Solicitud de Baja del Complejo
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Divider sx={{ mb: 3 }} />
            <DeleteComplejo
              complejo={{
                nombre: complejo.nombre || "",
                email: complejo.email || "",
                telefono: complejo.telefono || "",
              }}
            />
          </AccordionDetails>
        </Accordion>
      </Stack>

      <Box display="flex" justifyContent="center" mt={4}>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(`/app/complejos/${idComplejo}`)}
          sx={{ px: 4, py: 1.2, borderRadius: 2 }}
        >
          Volver a la vista del Complejo
        </Button>
      </Box>
    </Container>
  );
};

export default EditComplejos;
