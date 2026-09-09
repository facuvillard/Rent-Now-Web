import React from "react";
import { Box } from "@mui/material";

export default function CardFooter({ children, sx = {}, ...rest }) {
  return (
    <Box
      sx={{
        pt: 1.5,
        mt: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid",
        borderColor: "divider",
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
