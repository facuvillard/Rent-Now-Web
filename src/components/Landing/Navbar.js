import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Box,
  Container,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LoginIcon from "@mui/icons-material/Login";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { Link as RouterLink } from "react-router-dom";
import rentnowLogo from "../../assets/img/logos/rentnow-logo-landing.png";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 30 });

  const navItems = [
    { label: "Ventajas", href: "#Features" },
    { label: "Nosotros", href: "#About" },
    { label: "Preguntas Frecuentes", href: "#FAQ" },
    { label: "Contacto", href: "#Contacto" },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        elevation={trigger ? 4 : 0}
        sx={{
          bgcolor: trigger ? "rgba(15, 23, 42, 0.95)" : "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(8px)",
          transition: "all 0.3s ease",
          borderBottom: "1px solid",
          borderColor: trigger ? "rgba(255,255,255,0.1)" : "transparent",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
            {/* Logo */}
            <Stack direction="row" spacing={1.5} alignItems="center" component="a" href="#" sx={{ textDecoration: "none" }}>
              <Box
                component="img"
                src={rentnowLogo}
                alt="RentNow Logo"
                sx={{ height: 40, display: "block" }}
              />
            </Stack>

            {/* Desktop Navigation */}
            <Stack direction="row" spacing={2} alignItems="center" sx={{ display: { xs: "none", md: "flex" } }}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  href={item.href}
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    fontWeight: 500,
                    textTransform: "none",
                    fontSize: "0.95rem",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Button
                component={RouterLink}
                to="/login"
                variant="contained"
                color="primary"
                startIcon={<LoginIcon />}
                sx={{
                  ml: 2,
                  borderRadius: 2,
                  px: 2.5,
                  fontWeight: 700,
                  textTransform: "none",
                }}
              >
                Ingresar al Sistema
              </Button>
            </Stack>

            {/* Mobile menu trigger */}
            <IconButton
              color="inherit"
              edge="end"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, bgcolor: "background.paper", p: 2 } }}
      >
        <Box sx={{ my: 2 }}>
          <Typography variant="h6" fontWeight={800} color="primary.main">
            RentNow
          </Typography>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component="a"
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding sx={{ mt: 2 }}>
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              color="primary"
              fullWidth
              startIcon={<LoginIcon />}
              onClick={() => setMobileOpen(false)}
            >
              Iniciar Sesión
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
