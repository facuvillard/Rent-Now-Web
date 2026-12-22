import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Grid,
  CircularProgress,
  Button,
  Fab,
  Alert,
  AlertTitle,
  Chip,
  Stack,
  Container,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { getEspaciosByIdComplejo } from "api/espacios";
import imgPlaceHolder from "assets/img/image-placeholder.png";
import Modal from "components/utils/Dialog/Dialog";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import DeleteEspacio from "components/App/Espacios/DeleteEspacio";

export default function Espacios() {
  const [espacios, setEspacios] = useState([]);
  const [selectedEspacio, setSelectedEspacio] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { idComplejo } = useParams();
  const currentLocation = useLocation().pathname;
  const navigate = useNavigate();

  const [openModal, setOpenModal] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [alertContent, setAlertContent] = useState("");
  const [alertType, setAlertType] = useState("info");

  const loadEspacios = () => {
    setIsLoading(true);
    getEspaciosByIdComplejo(idComplejo).then((response) => {
      if (response.status === "OK") {
        setEspacios(response.data || []);
      }
      setIsLoading(false);
    });
  };

  useEffect(() => {
    loadEspacios();
  }, [idComplejo]);

  return (
    <Container maxWidth="xl" sx={{ py: 3, position: "relative", minHeight: "80vh" }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Canchas y Espacios Deportivos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Administra tus canchas, superficies, tarifas por turno y disponibilidad.
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => navigate(`${currentLocation}/registrar`)}
          sx={{ borderRadius: 2, display: { xs: "none", sm: "inline-flex" } }}
        >
          Nuevo Espacio
        </Button>
      </Box>

      {isLoading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="40vh">
          <CircularProgress color="primary" />
        </Box>
      ) : espacios.length === 0 ? (
        <Box display="flex" justifyContent="center" mt={6}>
          <Alert
            severity="info"
            sx={{ maxWidth: 600, width: "100%", borderRadius: 3, p: 3 }}
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => navigate(`${currentLocation}/registrar`)}
              >
                Crear Ahora
              </Button>
            }
          >
            <AlertTitle sx={{ fontWeight: 700 }}>No tienes espacios registrados</AlertTitle>
            Haz click en el botón <strong>Nuevo espacio</strong> para registrar tus canchas y comenzar a recibir reservas.
          </Alert>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {espacios.map((espacio) => (
            <Grid key={espacio.id} item xs={12} sm={6} md={4} lg={3}>
              <Card
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={
                      espacio.foto && espacio.foto.length > 0
                        ? espacio.foto[0]
                        : imgPlaceHolder
                    }
                    alt={espacio.nombre}
                    sx={{ objectFit: "cover" }}
                  />
                  <Chip
                    label={espacio.estado || "Activo"}
                    size="small"
                    color={espacio.estado === "Inhabilitado" ? "default" : "success"}
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      fontWeight: 600,
                      backdropFilter: "blur(6px)",
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom noWrap>
                    {espacio.nombre}
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={0.5} mb={1.5}>
                    <Chip
                      icon={<SportsSoccerIcon />}
                      label={espacio.tipoEspacio}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      label={espacio.infraestructura}
                      size="small"
                      variant="outlined"
                      color="secondary"
                    />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Capacidad: <strong>{espacio.capacidad} jugadores</strong>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Piso: <strong>{espacio.tipoPiso}</strong>
                  </Typography>
                  <Typography variant="h6" color="primary.main" fontWeight={700} sx={{ mt: 1 }}>
                    ${espacio.precioTurno} <Typography component="span" variant="caption" color="text.secondary">/ turno</Typography>
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: "space-between" }}>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => {
                      setSelectedEspacio(espacio);
                      setOpenModal(true);
                    }}
                  >
                    Eliminar
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`${currentLocation}/${espacio.id}/modificar`)}
                    sx={{ borderRadius: 2 }}
                  >
                    Editar
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Floating Action Button for mobile */}
      <Fab
        color="primary"
        aria-label="add"
        title="Registrar espacio"
        onClick={() => navigate(`${currentLocation}/registrar`)}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          display: { sm: "none" },
        }}
      >
        <AddIcon />
      </Fab>

      <Modal
        size="sm"
        title={`¿Eliminar espacio "${selectedEspacio.nombre || ""}"?`}
        open={openModal}
        setOpen={setOpenModal}
      >
        <DeleteEspacio
          setOpenAlert={setOpenAlert}
          setOpenModal={setOpenModal}
          setIsLoading={setIsLoading}
          espacio={selectedEspacio}
          setAlertContent={setAlertContent}
          setAlertType={setAlertType}
        />
      </Modal>

      <AlertCustom
        open={openAlert}
        setOpen={setOpenAlert}
        text={alertContent}
        type={alertType}
      />
    </Container>
  );
}
