import React, { useState, useEffect } from "react";
import {
  Button,
  ButtonGroup,
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Paper,
} from "@mui/material";
import BarChart from "./BarChart";
import MaterialTable from "material-table";
import moment from "moment";
import { getRankingConcurrenciaApi } from "api/estadisticas";

export default function RankingConcurrencia() {
  const [isLoading, setIsLoading] = useState(true);
  const [ranking, setRanking] = useState([]);
  const [date, setDate] = useState(moment().subtract(1, "months").toDate());
  const [dateToShow, setDateToShow] = useState(1);

  useEffect(() => {
    setIsLoading(true);
    getRankingConcurrenciaApi(date).then((resp) => {
      if (resp && Array.isArray(resp.data)) {
        setRanking(resp.data);
      }
      setIsLoading(false);
    });
  }, [date]);

  return (
    <Box sx={{ py: 2 }}>
      {/* Date filter buttons */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Ranking de Complejos por Concurrencia
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Muestra los complejos con mayor actividad de reservas en la plataforma
          </Typography>
        </Box>
        <ButtonGroup variant="outlined">
          <Button
            variant={dateToShow === 12 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().subtract(12, "months").toDate());
              setDateToShow(12);
            }}
          >
            Un año
          </Button>
          <Button
            variant={dateToShow === 3 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().subtract(3, "months").toDate());
              setDateToShow(3);
            }}
          >
            Tres meses
          </Button>
          <Button
            variant={dateToShow === 1 ? "contained" : "outlined"}
            onClick={() => {
              setDate(moment().subtract(1, "months").toDate());
              setDateToShow(1);
            }}
          >
            Un mes
          </Button>
        </ButtonGroup>
      </Box>

      {/* Chart */}
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ width: "100%", height: 380 }}>
            {isLoading ? (
              <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                <CircularProgress color="primary" />
              </Box>
            ) : (
              <BarChart data={ranking} />
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Table */}
      <MaterialTable
        isLoading={isLoading}
        title="Posiciones del Ranking"
        columns={[
          {
            title: "#",
            render: (rowData, index) => (
              <Typography variant="body2" fontWeight={700}>
                {index + 1}
              </Typography>
            ),
          },
          {
            title: "COMPLEJO",
            field: "nombreComplejo",
            render: (rowData) => (
              <Typography variant="body2" fontWeight={600}>
                {rowData.nombreComplejo}
              </Typography>
            ),
          },
          {
            title: "RESERVAS CONCRETADAS",
            field: "cantidadReservas",
            render: (rowData) => `${rowData.cantidadReservas} reservas`,
          },
        ]}
        data={ranking}
        options={{
          pageSize: 10,
          exportButton: true,
        }}
      />
    </Box>
  );
}
