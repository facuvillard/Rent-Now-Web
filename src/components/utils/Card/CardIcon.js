import React from "react";
import { Box } from "@mui/material";

const colorMap = {
  warning: { bg: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', text: '#FFF' },
  success: { bg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', text: '#FFF' },
  danger: { bg: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)', text: '#FFF' },
  info: { bg: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)', text: '#FFF' },
  primary: { bg: 'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)', text: '#FFF' },
};

export default function CardIcon({ children, color = "primary", sx = {}, ...rest }) {
  const chosen = colorMap[color] || colorMap.primary;

  return (
    <Box
      sx={{
        background: chosen.bg,
        color: chosen.text,
        borderRadius: 2.5,
        p: 1.5,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
