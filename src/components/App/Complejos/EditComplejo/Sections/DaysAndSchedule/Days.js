import React, { useState } from "react";
import { Box, Button, CircularProgress, Alert } from "@mui/material";
import { useParams } from "react-router-dom";
import { updateComplejoApi } from "api/complejos";
import Dialog from "components/utils/Dialog/Dialog";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import WeeklyScheduleEditor from "components/utils/Schedule/WeeklyScheduleEditor";

const defaultHorarios = {
  Lunes: { abre: true, desde: "08:00", hasta: "23:00" },
  Martes: { abre: true, desde: "08:00", hasta: "23:00" },
  Miércoles: { abre: true, desde: "08:00", hasta: "23:00" },
  Jueves: { abre: true, desde: "08:00", hasta: "23:00" },
  Viernes: { abre: true, desde: "08:00", hasta: "23:00" },
  Sábado: { abre: true, desde: "09:00", hasta: "23:00" },
  Domingo: { abre: true, desde: "09:00", hasta: "21:00" },
  Feriados: { abre: false, desde: "10:00", hasta: "18:00" },
};

const Days = ({ horarios = {} }) => {
  const { idComplejo } = useParams();
  const [currentHorarios, setCurrentHorarios] = useState(horarios && Object.keys(horarios).length > 0 ? horarios : defaultHorarios);
  const [hasChanged, setHasChanged] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [alert, setAlert] = useState({
    open: false,
    text: "",
    type: "info",
  });

  const handleScheduleChange = (updated) => {
    setCurrentHorarios(updated);
    setHasChanged(true);
  };

  const handleConfirmUpdate = async () => {
    setIsSubmitting(true);
    const result = await updateComplejoApi({ horarios: currentHorarios }, idComplejo);
    setIsSubmitting(false);
    setOpenModal(false);

    if (result.status === "OK") {
      setAlert({
        open: true,
        text: "Los horarios de atención han sido actualizados con éxito",
        type: "success",
      });
      setHasChanged(false);
    } else {
      setAlert({
        open: true,
        text: result.message || "Error al actualizar horarios",
        type: "error",
      });
    }
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <WeeklyScheduleEditor
        value={currentHorarios}
        onChange={handleScheduleChange}
      />

      <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          color="primary"
          disabled={!hasChanged || isSubmitting}
          onClick={() => setOpenModal(true)}
          sx={{ px: 4, py: 1.2, fontWeight: 700 }}
        >
          {isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Actualizar Horarios"}
        </Button>
      </Box>

      {/* Confirmation Modal */}
      <Dialog
        title="¿Confirmar actualización de horarios?"
        open={openModal}
        setOpen={setOpenModal}
        size="sm"
      >
        <Box sx={{ p: 2 }}>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Si modificas los horarios de atención del complejo, esto impactará en los horarios en los cuales se pueden registrar nuevos turnos.
          </Alert>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
            <Button variant="outlined" color="secondary" onClick={() => setOpenModal(false)}>
              Cancelar
            </Button>
            <Button variant="contained" color="primary" onClick={handleConfirmUpdate}>
              Guardar Cambios
            </Button>
          </Box>
        </Box>
      </Dialog>

      <AlertCustom
        open={alert.open}
        setOpen={(open) => setAlert((prev) => ({ ...prev, open }))}
        text={alert.text}
        type={alert.type}
      />
    </Box>
  );
};

export default Days;
