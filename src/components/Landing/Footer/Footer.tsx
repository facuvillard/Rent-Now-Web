import React from "react";
import { Container, Typography, Grid, IconButton, Box, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import argentinaImage from "../../../assets/img/Landing/argentina-logo.png";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "secondary.dark", color: "#FFFFFF", py: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between" alignItems="center">
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
              <SportsSoccerIcon sx={{ color: "primary.main" }} />
              <Typography variant="h5" fontWeight={800}>
                RentNow
              </Typography>
            </Stack>
            <Typography variant="body2" color="grey.400" sx={{ mb: 2 }}>
              Gestión inteligente de complejos y canchas deportivas.
            </Typography>
            <Typography variant="caption" color="grey.500" display="block">
              © {new Date().getFullYear()} RentNow Web. Todos los derechos reservados.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4} textAlign={{ xs: "left", md: "center" }}>
            <Typography variant="subtitle2" fontWeight={700} color="grey.300" gutterBottom>
              PRESENCIA REGIONAL
            </Typography>
            <Box display="flex" alignItems="center" justifyContent={{ xs: "flex-start", md: "center" }} gap={1}>
              <Box
                component="img"
                src={argentinaImage}
                alt="Argentina"
                sx={{ width: 28, height: 28, objectFit: "contain" }}
              />
              <Typography variant="body2" color="grey.400">
                Córdoba, Argentina
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4} textAlign={{ xs: "left", md: "right" }}>
            <Typography variant="subtitle2" fontWeight={700} color="grey.300" gutterBottom>
              SEGUINOS EN REDES
            </Typography>
            <Stack direction="row" spacing={1} justifyContent={{ xs: "flex-start", md: "flex-end" }}>
              <IconButton
                color="inherit"
                href="https://facebook.com"
                target="_blank"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://twitter.com"
                target="_blank"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                color="inherit"
                href="https://instagram.com"
                target="_blank"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                <InstagramIcon />
              </IconButton>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}