import React, { useEffect } from "react";
import { useFormikContext } from "formik";
import { Box, Typography, Alert } from "@mui/material";
import WeeklyScheduleEditor, { DAYS_LIST } from "components/utils/Schedule/WeeklyScheduleEditor";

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

const Horarios = () => {
  const { values, setFieldValue } = useFormikContext();

  useEffect(() => {
    if (!values.horarios || Object.keys(values.horarios).length === 0) {
      setFieldValue("horarios", defaultHorarios);
    }
  }, [setFieldValue, values.horarios]);

  const handleScheduleChange = (updatedSchedule) => {
    setFieldValue("horarios", updatedSchedule);
  };

  return (
    <Box sx={{ width: "100%", py: 2 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: 700, mb: 1, color: "#0F172A" }}>
        Días y Horarios de Atención
      </Typography>
      <Typography variant="body2" align="center" sx={{ color: "#64748B", mb: 3 }}>
        Establece los horarios habituales de apertura y cierre para cada día de la semana.
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Estos horarios definirán los intervalos en los cuales los clientes podrán ver y reservar turnos en tu complejo.
      </Alert>

      <WeeklyScheduleEditor
        value={values.horarios || defaultHorarios}
        onChange={handleScheduleChange}
      />
    </Box>
  );
};

export default Horarios;
