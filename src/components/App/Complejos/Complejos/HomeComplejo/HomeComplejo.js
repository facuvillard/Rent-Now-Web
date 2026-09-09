import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Button,
  ButtonGroup,
  Avatar,
  Stack,
  CircularProgress,
  useTheme,
} from "@mui/material";
import TodayIcon from "@mui/icons-material/Today";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import BarChartIcon from "@mui/icons-material/BarChart";
import PieChartIcon from "@mui/icons-material/PieChart";

import { getDatosHome } from "api/estadisticas";
import moment from "moment";
import "moment/locale/es";

import ResponsiveBarChart from "./ResponsiveBarChart";
import ResponsivePieChart from "./ResponsivePieChart";

export default function HomeComplejo() {
  const theme = useTheme();
  const { idComplejo } = useParams();
  const [date, setDate] = useState(moment().add(-1, "months").toDate());
  const [data, setData] = useState(null);
  const [dataPie, setDataPie] = useState([]);
  const [dateToShow, setDateToShow] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    getDatosHome(idComplejo, date)
      .then((response) => {
        if (!isMounted) return;
        if (response.status === "OK" && response.data) {
          setData(response.data);
          setDataPie([
            {
              id: "Cliente de Complejo",
              label: "Cliente Complejo",
              value: response.data.cantidadReservasWeb || 0,
            },
            {
              id: "Cliente de Aplicación",
              label: "App Móvil",
              value: response.data.cantidadReservasApp || 0,
            },
          ]);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [idComplejo, date]);

  return (
    <Box sx={{ py: 2 }}>
      {/* Date Range Selector */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700} color="text.primary">
          Panel de Control y Estadísticas
        </Typography>
        <ButtonGroup variant="outlined" sx={{ borderRadius: 2 }}>
          <Button
            variant={dateToShow === 12 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().add(-12, "months").toDate());
              setDateToShow(12);
            }}
          >
            Último Año
          </Button>
          <Button
            variant={dateToShow === 3 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().add(-3, "months").toDate());
              setDateToShow(3);
            }}
          >
            Últimos 3 Meses
          </Button>
          <Button
            variant={dateToShow === 1 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().add(-1, "months").toDate());
              setDateToShow(1);
            }}
          >
            Último Mes
          </Button>
        </ButtonGroup>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} mb={4}>
        {/* Date Card */}
        <Grid item xs={12} sm={12} md={4}>
          <Card
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              background: "linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="text.secondary" fontWeight={600} textTransform="uppercase" letterSpacing={0.5}>
                  Fecha Actual
                </Typography>
                <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mt: 0.5, textTransform: "capitalize" }}>
                  {moment().format("dddd DD [de] MMMM")}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Año {moment().format("YYYY")}
                </Typography>
              </Box>
              <Avatar
                sx={{
                  bgcolor: "primary.light",
                  color: "primary.contrastText",
                  width: 54,
                  height: 54,
                  boxShadow: "0 4px 12px rgba(245,158,11,0.25)",
                }}
              >
                <TodayIcon fontSize="medium" />
              </Avatar>
            </Stack>
          </Card>
        </Grid>

        {/* Concretadas */}
        <Grid item xs={12} sm={12} md={4}>
          <Card
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              background: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="success.dark" fontWeight={600} textTransform="uppercase" letterSpacing={0.5}>
                  Reservas Concretadas
                </Typography>
                <Typography variant="h4" fontWeight={800} color="success.dark" sx={{ mt: 0.5 }}>
                  {isLoading ? "..." : (data ? data.cantidadConcretadas : 0)}
                </Typography>
                <Typography variant="caption" color="success.main">
                  Exitosas en el período
                </Typography>
              </Box>
              <Avatar
                sx={{
                  bgcolor: "success.main",
                  color: "#fff",
                  width: 54,
                  height: 54,
                  boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
                }}
              >
                <CheckCircleOutlineIcon fontSize="medium" />
              </Avatar>
            </Stack>
          </Card>
        </Grid>

        {/* Inconclusas / Canceladas */}
        <Grid item xs={12} sm={12} md={4}>
          <Card
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              background: "linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="error.dark" fontWeight={600} textTransform="uppercase" letterSpacing={0.5}>
                  Reservas Inconclusas
                </Typography>
                <Typography variant="h4" fontWeight={800} color="error.dark" sx={{ mt: 0.5 }}>
                  {isLoading ? "..." : (data ? data.cantidadInconclusas : 0)}
                </Typography>
                <Typography variant="caption" color="error.main">
                  Canceladas o expiradas
                </Typography>
              </Box>
              <Avatar
                sx={{
                  bgcolor: "error.main",
                  color: "#fff",
                  width: 54,
                  height: 54,
                  boxShadow: "0 4px 12px rgba(239,68,68,0.3)",
                }}
              >
                <HighlightOffIcon fontSize="medium" />
              </Avatar>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row */}
      {isLoading ? (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress color="primary" />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {/* Bar Chart */}
          <Grid item xs={12} md={6}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                height: "100%",
              }}
            >
              <CardHeader
                avatar={<BarChartIcon color="primary" />}
                title={<Typography variant="h6" fontWeight={700}>Cantidad de Reservas por Espacio</Typography>}
                subheader="Comparativa de reservas concretadas vs inconclusas"
              />
              <CardContent sx={{ height: 380, pt: 0 }}>
                <ResponsiveBarChart data={data ? data.data : []} />
              </CardContent>
            </Card>
          </Grid>

          {/* Pie Chart */}
          <Grid item xs={12} md={6}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                height: "100%",
              }}
            >
              <CardHeader
                avatar={<PieChartIcon color="secondary" />}
                title={<Typography variant="h6" fontWeight={700}>Reservas por Canal / Tipo de Cliente</Typography>}
                subheader="Distribución entre canales web y app móvil"
              />
              <CardContent sx={{ height: 380, pt: 0 }}>
                <ResponsivePieChart data={dataPie} />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
