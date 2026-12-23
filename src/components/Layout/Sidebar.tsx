import type { ReactNode } from "react";
import type { Action, Subject } from "auth/ability";
import React, { useState } from "react";
import {
  Drawer,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Box,
  Typography,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import SettingsIcon from "@mui/icons-material/Settings";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import TodayIcon from "@mui/icons-material/Today";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import BlurLinearIcon from "@mui/icons-material/BlurLinear";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import BarChartIcon from "@mui/icons-material/BarChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import StarIcon from "@mui/icons-material/Star";
import HourglassFullOutlinedIcon from "@mui/icons-material/HourglassFullOutlined";
import { Link as RouterLink, useLocation, useParams } from "react-router-dom";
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
  sideBarOpenHandler?: () => void;
  isSideBarOpen: boolean;
  isCollapsable?: boolean;
  collapsableState?: (open: boolean) => void;
}

const SideBarButton = ({
  permiso,
  elemento,
  ruta,
  icon,
  text,
  sideBarOpenHandler,
  isSideBarOpen,
  isCollapsable,
  collapsableState,
}: ButtonProps) => {
  const location = useLocation();
  const isSelected = location.pathname === ruta;

  return (
    <Can I={permiso} a={elemento}>
      <ListItemButton
        component={RouterLink}
        to={ruta}
        selected={isSelected}
        onClick={() => {
          if (isCollapsable && collapsableState) {
            collapsableState(false);
          }
        }}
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

export default function Sidebar({ sideBarOpenHandler, isSideBarOpen }: { sideBarOpenHandler: () => void; isSideBarOpen: boolean }) {
  const [openReservas, setOpenReservas] = useState(true);
  const [openEstadisticas, setOpenEstadisticas] = useState(false);
  const [openReportes, setOpenReportes] = useState(false);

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

          <Can I="admin" a="estadisticas">
            <ListItemButton
              onClick={() => setOpenEstadisticas((prev) => !prev)}
              sx={{ py: 1.2, px: 2.5, color: "grey.300" }}
            >
              <ListItemIcon sx={{ color: "grey.400", minWidth: 40 }}>
                <TrendingUpIcon />
              </ListItemIcon>
              {isSideBarOpen && <ListItemText primary="Estadísticas" />}
              {isSideBarOpen && (openEstadisticas ? <ExpandLess /> : <ExpandMore />)}
            </ListItemButton>
            <Collapse in={openEstadisticas && isSideBarOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding sx={{ bgcolor: "rgba(0,0,0,0.2)" }}>
                <SideBarButton
                  permiso="admin"
                  elemento="estadisticas"
                  ruta={Routes.RANKING_CONCURRENCIA}
                  icon={<BarChartIcon />}
                  text="Ranking Concurrencia"
                  isSideBarOpen={isSideBarOpen}
                />
              </List>
            </Collapse>
          </Can>

          {/* Complejo Owner Routes */}
          {idComplejo && idComplejo !== "registrar" && (
            <>
              <Can I="read" a="complejo">
                <SideBarButton
                  permiso="read"
                  elemento="complejo"
                  ruta={`/app/complejos/${idComplejo}`}
                  icon={<HomeIcon />}
                  text="Panel Principal"
                  isSideBarOpen={isSideBarOpen}
                />
              </Can>

              <Can I="read" a="reserva">
                <ListItemButton
                  onClick={() => setOpenReservas((prev) => !prev)}
                  sx={{ py: 1.2, px: 2.5, color: "grey.300" }}
                >
                  <ListItemIcon sx={{ color: "grey.400", minWidth: 40 }}>
                    <MenuBookIcon />
                  </ListItemIcon>
                  {isSideBarOpen && <ListItemText primary="Reservas" />}
                  {isSideBarOpen && (openReservas ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
                <Collapse in={openReservas && isSideBarOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding sx={{ bgcolor: "rgba(0,0,0,0.2)" }}>
                    <SideBarButton
                      permiso="read"
                      elemento="reserva"
                      ruta={`/app/complejos/${idComplejo}/calendario`}
                      icon={<TodayIcon />}
                      text="Calendario"
                      isSideBarOpen={isSideBarOpen}
                    />
                    <SideBarButton
                      permiso="read"
                      elemento="reserva"
                      ruta={`/app/complejos/${idComplejo}/reservas/listado`}
                      icon={<ListAltOutlinedIcon />}
                      text="Listado Histórico"
                      isSideBarOpen={isSideBarOpen}
                    />
                    <SideBarButton
                      permiso="read"
                      elemento="reserva"
                      ruta={`/app/complejos/${idComplejo}/reservas/pendientes`}
                      icon={<HourglassFullOutlinedIcon />}
                      text="Pendientes"
                      isSideBarOpen={isSideBarOpen}
                    />
                  </List>
                </Collapse>
              </Can>

              <Can I="read" a="espacio">
                <SideBarButton
                  permiso="read"
                  elemento="espacio"
                  ruta={`/app/complejos/${idComplejo}/espacios`}
                  icon={<SportsSoccerIcon />}
                  text="Canchas / Espacios"
                  isSideBarOpen={isSideBarOpen}
                />
              </Can>

              <Can I="read" a="reporte">
                <ListItemButton
                  onClick={() => setOpenReportes((prev) => !prev)}
                  sx={{ py: 1.2, px: 2.5, color: "grey.300" }}
                >
                  <ListItemIcon sx={{ color: "grey.400", minWidth: 40 }}>
                    <EqualizerIcon />
                  </ListItemIcon>
                  {isSideBarOpen && <ListItemText primary="Reportes" />}
                  {isSideBarOpen && (openReportes ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
                <Collapse in={openReportes && isSideBarOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding sx={{ bgcolor: "rgba(0,0,0,0.2)" }}>
                    <SideBarButton
                      permiso="read"
                      elemento="reporte"
                      ruta={`/app/complejos/${idComplejo}/reportes/concurrencia`}
                      icon={<BlurLinearIcon />}
                      text="Concurrencia"
                      isSideBarOpen={isSideBarOpen}
                    />
                  </List>
                </Collapse>
              </Can>

              <Can I="read" a="valoracion">
                <SideBarButton
                  permiso="read"
                  elemento="valoracion"
                  ruta={`/app/complejos/${idComplejo}/valoraciones/listado`}
                  icon={<StarIcon />}
                  text="Opiniones"
                  isSideBarOpen={isSideBarOpen}
                />
              </Can>
            </>
          )}
        </List>

        {/* Bottom configuration */}
        {idComplejo && idComplejo !== "registrar" && (
          <List sx={{ pb: 2 }}>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 1 }} />
            <Can I="update" a="complejo">
              <SideBarButton
                permiso="update"
                elemento="complejo"
                ruta={`/app/complejos/${idComplejo}/modificar`}
                icon={<SettingsIcon />}
                text="Configuración"
                isSideBarOpen={isSideBarOpen}
              />
            </Can>
          </List>
        )}
      </Box>
    </Drawer>
  );
}
