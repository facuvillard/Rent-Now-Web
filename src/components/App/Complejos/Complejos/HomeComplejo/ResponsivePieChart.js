import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { Box, Typography } from "@mui/material";

export default function ResponsivePieChart({ data }) {
  const total = (data || []).reduce((acc, curr) => acc + (curr.value || 0), 0);

  if (!data || data.length === 0 || total === 0) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height="100%">
        <Typography variant="body2" color="text.secondary">
          No hay reservas registradas en el período seleccionado.
        </Typography>
      </Box>
    );
  }

  return (
    <ResponsivePie
      data={data}
      margin={{ top: 20, right: 60, bottom: 60, left: 60 }}
      innerRadius={0.55}
      padAngle={2}
      cornerRadius={4}
      activeOuterRadiusOffset={8}
      colors={["#2563EB", "#F59E0B"]}
      borderWidth={1}
      borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
      arcLinkLabelsSkipAngle={10}
      arcLinkLabelsTextColor="#475569"
      arcLinkLabelsThickness={2}
      arcLinkLabelsColor={{ from: "color" }}
      arcLabelsSkipAngle={10}
      arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2.5]] }}
      legends={[
        {
          anchor: "bottom",
          direction: "row",
          justify: false,
          translateY: 45,
          itemWidth: 150,
          itemHeight: 18,
          itemTextColor: "#64748B",
          symbolSize: 12,
          symbolShape: "circle",
        },
      ]}
    />
  );
}
