import type { ReactNode } from "react";
import type { Action, Subject } from "auth/ability";
import {
  Drawer,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import SettingsIcon from "@mui/icons-material/Settings";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import TodayIcon from "@mui/icons-material/Today";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Can } from "auth/can";
import * as Routes from "../../constants/routes";
import logoSinLetraAmarillo from "../../assets/img/logos/logo-amarillo-sin-letra.png";
import logoConLetraAmarillo from "../../assets/img/logos/logo-horizontal-blanco.png";

const drawerWidth = 260;

interface ButtonProps {
  permiso: Action;
  elemento: Subject;
  ruta: string;
  icon: ReactNode;
  text: string;
  isSideBarOpen: boolean;
}

const SideBarButton = ({
  permiso,
  elemento,
  ruta,
  icon,
  text,
  isSideBarOpen,
}: ButtonProps) => {
  const location = useLocation();
  const isSelected = location.pathname === ruta;

  return (
    <Can I={permiso} a={elemento}>
      <ListItemButton
        component={RouterLink}
        to={ruta}
        selected={isSelected}
        sx={{
          py: 1.2,
          px: 2.5,
          color: isSelected ? "primary.main" : "grey.300",
          bgcolor: isSelected ? "rgba(245, 158, 11, 0.15)" : "transparent",
          borderLeft: isSelected ? "4px solid" : "4px solid transparent",
          borderColor: isSelected ? "primary.main" : "transparent",
          "&:hover": {
            bgcolor: "rgba(255, 255, 255, 0.05)",
            color: "#FFFFFF",
          },
        }}
      >
        <ListItemIcon sx={{ color: isSelected ? "primary.main" : "grey.400", minWidth: 40 }}>
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={text}
          primaryTypographyProps={{
            fontSize: "0.9rem",
            fontWeight: isSelected ? 700 : 500,
          }}
        />
      </ListItemButton>
    </Can>
  );
};

export default function Sidebar({ isSideBarOpen }: { isSideBarOpen: boolean }) {
  const location = useLocation();
  // Extract idComplejo from URL if present
  const parts = location.pathname.split("/");
  const compIdx = parts.indexOf("complejos");
  const idComplejo = compIdx !== -1 && parts[compIdx + 1] ? parts[compIdx + 1] : "";

  return (
    <Drawer
      variant="permanent"
      open={isSideBarOpen}
      sx={{
        width: isSideBarOpen ? drawerWidth : 72,
        flexShrink: 0,
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        "& .MuiDrawer-paper": {
          width: isSideBarOpen ? drawerWidth : 72,
          transition: (theme) =>
            theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          overflowX: "hidden",
          bgcolor: "#0F172A",
          color: "#FFFFFF",
          borderRight: "1px solid rgba(255,255,255,0.08)",
        },
      }}
    >
      {/* Top Brand Area */}
      <Box
        sx={{
          height: 64,
          display: "flex",
          alignItems: "center",
          px: 2,
          bgcolor: "#0F172A",
        }}
      >
        <Box
          component="img"
          src={isSideBarOpen ? logoConLetraAmarillo : logoSinLetraAmarillo}
          alt="RentNow"
          sx={{
            height: isSideBarOpen ? 36 : 32,
            objectFit: "contain",
            transition: "all 0.2s",
            mx: "auto",
          }}
        />
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <Box sx={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
        <List sx={{ py: 1 }}>
          {/* Admin Routes */}
          <SideBarButton
            permiso="admin"
            elemento="complejo"
            ruta={Routes.ADMIN_COMPLEJOS}
            icon={<HomeIcon />}
            text="Complejos"
            isSideBarOpen={isSideBarOpen}
          />
          <SideBarButton
            permiso="admin"
            elemento="usuario"
            ruta={Routes.USUARIOS}
            icon={<GroupIcon />}
            text="Usuarios"
            isSideBarOpen={isSideBarOpen}
          />

          {idComplejo && idComplejo !== "registrar" && (
            <>
              <SideBarButton
                permiso="read"
                elemento="reserva"
                ruta={`/app/complejos/${idComplejo}/agenda`}
                icon={<TodayIcon />}
                text="Agenda"
                isSideBarOpen={isSideBarOpen}
              />
              <SideBarButton
                permiso="read"
                elemento="espacio"
                ruta={`/app/complejos/${idComplejo}/espacios`}
                icon={<SportsSoccerIcon />}
                text="Canchas"
                isSideBarOpen={isSideBarOpen}
              />
              <SideBarButton
                permiso="update"
                elemento="complejo"
                ruta={`/app/complejos/${idComplejo}/modificar`}
                icon={<SettingsIcon />}
                text="Mi complejo"
                isSideBarOpen={isSideBarOpen}
              />
            </>
          )}
        </List>
      </Box>
    </Drawer>
  );
}
