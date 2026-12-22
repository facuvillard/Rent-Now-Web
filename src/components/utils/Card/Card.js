import React from "react";
import { Paper, Box } from "@mui/material";

export default function Card({ children, className, sx = {}, ...rest }) {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #E2E8F0',
        backgroundColor: '#FFFFFF',
        p: 2,
        position: 'relative',
        ...sx,
      }}
      className={className}
      {...rest}
    >
      {children}
    </Paper>
  );
}
