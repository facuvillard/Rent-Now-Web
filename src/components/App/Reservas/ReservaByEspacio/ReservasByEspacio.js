import React, { useEffect, useState } from "react";
import {
  Tabs,
  Tab,
  Box,
  Paper,
  CircularProgress,
  Fab,
  Grid,
  Container,
  Typography,
  Alert,
  AlertTitle,
  Button,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { getEspaciosByIdComplejo } from "api/espacios";
import { useParams, useNavigate } from "react-router-dom";
import RegisterReserva from "components/App/Reservas/RegisterReserva/RegisterReserva";
import EspacioCalendar from "./EspacioCalendar/EspacioCalendar";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";

const ReservasByEspacio = () => {
  const { idComplejo } = useParams();
  const navigate = useNavigate();
  const [espacios, setEspacios] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState("");
  const [showRegistroReserva, setShowRegistroReserva] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getEspaciosByIdComplejo(idComplejo).then((response) => {
      if (response.status === "OK" && response.data?.length > 0) {
        setEspacios(response.data);
        setCurrentTab(response.data[0].id);
      }
      setIsLoading(false);
    });
  }, [idComplejo]);

  const handleChangeTab = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const handleToggleRegistro = () => {
    setShowRegistroReserva((prev) => !prev);
  };

  const handleReservaExitosa = () => {
    setShowRegistroReserva(false);
    setShowAlert(true);
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (espacios.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Alert
          severity="warning"
          sx={{ borderRadius: 3, p: 3 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => navigate(`/app/complejos/${idComplejo}/espacios/registrar`)}
            >
              Registrar Espacio
            </Button>
          }
        >
          <AlertTitle sx={{ fontWeight: 700 }}>No hay canchas registradas</AlertTitle>
          Para gestionar y visualizar el calendario de reservas necesitas registrar al menos un espacio deportivo.
        </Alert>
      </Container>
    );
  }

  const selectedEspacio = espacios.find((e) => e.id === currentTab) || espacios[0];

  return (
    <Box sx={{ py: 2 }}>
      {/* Tabs navigation for espacios */}
      <Paper elevation={0} sx={{ borderRadius: 2, border: "1px solid", borderColor: "divider", mb: 2 }}>
        <Tabs
          value={currentTab}
          onChange={handleChangeTab}
          variant="scrollable"
          scrollButtons="auto"
          textColor="primary"
          indicatorColor="primary"
          sx={{ px: 2 }}
        >
          {espacios.map((espacio) => (
            <Tab
              key={espacio.id}
              value={espacio.id}
              icon={<SportsSoccerIcon fontSize="small" />}
              iconPosition="start"
              label={`${espacio.nombre} (${espacio.tipoEspacio})`}
              sx={{ fontWeight: 600, minHeight: 56 }}
            />
          ))}
        </Tabs>
      </Paper>

      {/* Main Content: Calendar or Register Form */}
      <Box>
        {!showRegistroReserva ? (
          selectedEspacio && <EspacioCalendar espacio={selectedEspacio} />
        ) : (
          selectedEspacio && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
              <RegisterReserva
                handleClickReservaRegistradaConExito={handleReservaExitosa}
                espacio={selectedEspacio}
              />
            </Paper>
          )
        )}
      </Box>

      {/* Floating Action Button */}
      <Fab
        color={!showRegistroReserva ? "primary" : "secondary"}
        aria-label="reserva"
        variant="extended"
        onClick={handleToggleRegistro}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
          px: 3,
        }}
      >
        {!showRegistroReserva ? (
          <>
            <AddIcon sx={{ mr: 1 }} />
            Nueva Reserva
          </>
        ) : (
          <>
            <CalendarMonthIcon sx={{ mr: 1 }} />
            Ver Calendario
          </>
        )}
      </Fab>

      <AlertCustom
        type="success"
        text="Reserva registrada con éxito"
        open={showAlert}
        setOpen={setShowAlert}
      />
    </Box>
  );
};

export default ReservasByEspacio;
