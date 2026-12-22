import React from "react";
import { Avatar, Box } from "@mui/material";

export default function CardAvatar({ children, sx = {}, ...rest }) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        borderRadius: "50%",
        overflow: "hidden",
        p: 0.5,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
