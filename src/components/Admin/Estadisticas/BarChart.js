import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { Box, Typography } from "@mui/material";

export default function BarChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="100%">
        <Typography variant="body2" color="text.secondary">
          No hay datos de concurrencia para el período seleccionado.
        </Typography>
      </Box>
    );
  }

  const chartData = [...data].reverse().slice(-5);

  return (
    <ResponsiveBar
      layout="horizontal"
      margin={{ top: 30, right: 60, bottom: 50, left: 160 }}
      data={chartData}
      indexBy="nombreComplejo"
      keys={["cantidadReservas"]}
      colors={["#F59E0B"]}
      borderRadius={6}
      borderColor={{ from: "color", modifiers: [["darker", 1.6]] }}
      enableGridX
      enableGridY={false}
      axisTop={null}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: "Cantidad de Reservas",
        legendPosition: "middle",
        legendOffset: 38,
      }}
      axisLeft={{
        tickSize: 5,
        tickPadding: 8,
        tickRotation: 0,
      }}
      padding={0.4}
      labelSkipWidth={16}
      labelTextColor="#FFFFFF"
      animate={true}
    />
  );
}
