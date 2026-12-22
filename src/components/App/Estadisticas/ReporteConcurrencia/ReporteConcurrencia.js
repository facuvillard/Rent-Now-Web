import React, { useState, useEffect } from "react";
import { ResponsiveHeatMap } from "@nivo/heatmap";
import { ResponsiveBar } from "@nivo/bar";
import { getReservasComplejoHistorico } from "api/reservas";
import { useParams } from "react-router-dom";
import { tiposEspacio } from "constants/espacios/constants";
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  Stack,
  CircularProgress,
  Divider,
} from "@mui/material";
import DateRangeIcon from "@mui/icons-material/DateRange";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import BarChartIcon from "@mui/icons-material/BarChart";
import TableChartIcon from "@mui/icons-material/TableChart";
import moment from "moment";
import "moment/locale/es";
import Datepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import es from "date-fns/locale/es";

const DAYS = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
const FRANJAS = ["Mañana", "Siesta", "Tarde", "Noche"];

const ReporteConcurrencia = () => {
  const [reservas, setReservas] = useState([]);
  const [daySelected, setDaySelected] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [reservasByDay, setReservasByDay] = useState([]);
  const [reservasByFranja, setReservasByFranja] = useState([]);
  const [fechaDesde, setFechaDesde] = useState(moment().subtract(2, "months").toDate());
  const [fechaHasta, setFechaHasta] = useState(moment().toDate());

  const { idComplejo } = useParams();

  const formatReservasForHeatMap = (rawReservas) => {
    // Map by sport type and day
    const matrix = {};
    tiposEspacio.forEach((tipo) => {
      matrix[tipo] = { Lunes: 0, Martes: 0, Miercoles: 0, Jueves: 0, Viernes: 0, Sabado: 0, Domingo: 0 };
    });

    rawReservas.forEach((r) => {
      const tipo = r.espacio?.tipoEspacio;
      if (!tipo) return;
      if (!matrix[tipo]) {
        matrix[tipo] = { Lunes: 0, Martes: 0, Miercoles: 0, Jueves: 0, Viernes: 0, Sabado: 0, Domingo: 0 };
      }
      const rawDay = (r.diaString || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const matchedDay = DAYS.find((d) => d.toLowerCase() === rawDay.toLowerCase());
      if (matchedDay) {
        matrix[tipo][matchedDay] = (matrix[tipo][matchedDay] || 0) + 1;
      }
    });

    // Convert to Nivo HeatMap 0.87 format: [{ id, data: [{ x, y }] }]
    const formatted = Object.keys(matrix).map((tipo) => ({
      id: tipo,
      data: DAYS.map((d) => ({
        x: d,
        y: matrix[tipo][d],
      })),
    }));

    setReservasByDay(formatted);
  };

  const loadData = () => {
    setIsLoading(true);
    getReservasComplejoHistorico(idComplejo, fechaDesde, fechaHasta).then((response) => {
      if (response.status === "OK" && Array.isArray(response.data)) {
        setReservas(response.data);
        formatReservasForHeatMap(response.data);
      }
      setIsLoading(false);
    });
  };

  useEffect(() => {
    loadData();
  }, [idComplejo]);

  // When selected day or reservas changes, update byFranja chart
  useEffect(() => {
    if (!daySelected) return;

    const franjaMap = {
      Mañana: {},
      Siesta: {},
      Tarde: {},
      Noche: {},
    };

    tiposEspacio.forEach((t) => {
      FRANJAS.forEach((f) => {
        franjaMap[f][t] = 0;
      });
    });

    reservas.forEach((r) => {
      const rawDay = (r.diaString || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (rawDay.toLowerCase() !== daySelected.toLowerCase()) return;

      const franja = r.franjaHoraria || "Tarde";
      const tipo = r.espacio?.tipoEspacio;
      if (franjaMap[franja] && tipo) {
        franjaMap[franja][tipo] = (franjaMap[franja][tipo] || 0) + 1;
      }
    });

    const franjaData = FRANJAS.map((f) => ({
      franjaHoraria: f,
      ...franjaMap[f],
    }));

    setReservasByFranja(franjaData);
  }, [daySelected, reservas]);

  return (
    <Box sx={{ py: 2 }}>
      {/* Header & Filter Card */}
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Reporte de Concurrencia Histórica
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Analiza los días y franjas horarias con mayor afluencia en tu complejo deportivo.
          </Typography>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4} md={3}>
              <Datepicker
                selected={fechaDesde}
                onChange={(date) => setFechaDesde(date)}
                dateFormat="MM/yyyy"
                locale={es}
                showMonthYearPicker
                maxDate={fechaHasta}
                customInput={
                  <TextField
                    label="Desde"
                    fullWidth
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="start">
                          <DateRangeIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                }
              />
            </Grid>
            <Grid item xs={12} sm={4} md={3}>
              <Datepicker
                selected={fechaHasta}
                onChange={(date) => setFechaHasta(date)}
                dateFormat="MM/yyyy"
                locale={es}
                maxDate={moment().toDate()}
                showMonthYearPicker
                customInput={
                  <TextField
                    label="Hasta"
                    fullWidth
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="start">
                          <DateRangeIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                }
              />
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<FilterAltIcon />}
                onClick={loadData}
                fullWidth
              >
                Filtrar
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* HeatMap Card */}
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1} mb={2}>
            <TableChartIcon color="primary" />
            <Typography variant="h6" fontWeight={700}>
              Mapa de Calor: Ocupación por Día y Tipo de Deporte
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Haz click sobre cualquier celda para desglosar la concurrencia por franja horaria.
          </Typography>

          {isLoading ? (
            <Box display="flex" justifyContent="center" py={8}>
              <CircularProgress color="primary" />
            </Box>
          ) : reservasByDay.length === 0 ? (
            <Box py={4} textAlign="center">
              <Typography color="text.secondary">No hay suficientes datos para graficar.</Typography>
            </Box>
          ) : (
            <Box sx={{ height: 360, width: "100%" }}>
              <ResponsiveHeatMap
                data={reservasByDay}
                margin={{ top: 40, right: 60, bottom: 60, left: 140 }}
                valueFormat=">-.0f"
                axisTop={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Día de la Semana",
                  legendPosition: "middle",
                  legendOffset: -30,
                }}
                axisLeft={{
                  tickSize: 5,
                  tickPadding: 8,
                  tickRotation: 0,
                }}
                colors={{
                  type: "sequential",
                  scheme: "oranges",
                }}
                emptyColor="#F1F5F9"
                borderRadius={4}
                borderWidth={1}
                borderColor={{ from: "color", modifiers: [["darker", 0.4]] }}
                onClick={(cell) => {
                  if (cell?.data?.x) {
                    setDaySelected(cell.data.x);
                  }
                }}
              />
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Bar chart for selected day */}
      {daySelected && (
        <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <BarChartIcon color="secondary" />
              <Typography variant="h6" fontWeight={700}>
                Distribución por Franja Horaria — {daySelected.toUpperCase()}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Reservas discriminadas por Mañana, Siesta, Tarde y Noche
            </Typography>

            <Box sx={{ height: 380, width: "100%" }}>
              <ResponsiveBar
                data={reservasByFranja}
                keys={tiposEspacio}
                indexBy="franjaHoraria"
                margin={{ top: 20, right: 140, bottom: 50, left: 50 }}
                padding={0.35}
                colors={{ scheme: "paired" }}
                borderRadius={4}
                borderColor={{ from: "color", modifiers: [["darker", 1.6]] }}
                axisTop={null}
                axisRight={null}
                axisBottom={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Franja Horaria",
                  legendPosition: "middle",
                  legendOffset: 38,
                }}
                axisLeft={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Cantidad de Turnos",
                  legendPosition: "middle",
                  legendOffset: -40,
                }}
                legends={[
                  {
                    dataFrom: "keys",
                    anchor: "bottom-right",
                    direction: "column",
                    justify: false,
                    translateX: 130,
                    translateY: 0,
                    itemsSpacing: 4,
                    itemWidth: 120,
                    itemHeight: 20,
                    itemDirection: "left-to-right",
                    itemOpacity: 0.85,
                    symbolSize: 14,
                  },
                ]}
              />
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ReporteConcurrencia;
