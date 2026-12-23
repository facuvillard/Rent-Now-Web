import React from "react";
import { Container, Typography, Box } from "@mui/material";
import imagenFondo from "../../../assets/img/Landing/fondo-image.png";

const ComplejosAdheridos = () => {
  return (
    <Box sx={{ bgcolor: "#F8FAFC", py: 10, position: "relative", overflow: "hidden" }}>
      <Container maxWidth="lg" sx={{ position: "relative", textAlign: "center" }}>
        <Box
          component="img"
          src={imagenFondo}
          alt=""
          sx={{
            pointerEvents: "none",
            position: "absolute",
            top: -180,
            opacity: 0.15,
            width: "100%",
          }}
        />
        <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing={1.5}>
          RED DE PREDIOS
        </Typography>
        <Typography variant="h3" fontWeight={800} color="text.primary" sx={{ mt: 1, mb: 4 }}>
          Complejos Adheridos
        </Typography>
      </Container>
    </Box>
  );
};

export default ComplejosAdheridos;