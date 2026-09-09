import React from "react";
import { Box } from "@mui/material";

export default function CardHeader({ children, color = "primary", stats, icon, sx = {}, ...rest }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 1.5,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
