import React, { useContext, useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Popover,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  Box,
  Stack,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import StadiumIcon from "@mui/icons-material/Stadium";
import CircleIcon from "@mui/icons-material/Circle";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import logoHorizontal from "../../assets/img/logos/rentnow-letra.png";
import { getNotifications, readNotification, type Notification } from "api";
import { clearSession } from "auth/session";
import { ComplejoContext } from "components/App/Context/ComplejoContext";
import { dateTime, time } from "utils/format";

export default function Navbar({ withoutSidebar, sideBarOpenHandler, isSideBarOpen }: {
  withoutSidebar?: boolean;
  sideBarOpenHandler?: () => void;
  isSideBarOpen?: boolean;
}) {
  const [notificationsAnchorEl, setNotificationsAnchorEl] = useState<HTMLElement | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const currentComplejo = useContext(ComplejoContext);
  const navigate = useNavigate();
  const openNots = Boolean(notificationsAnchorEl);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    let current = true;
    const load = () => getNotifications().then((list) => current && setNotifications(list), () => {});
    void load();
    const timer = setInterval(load, 30_000);
    return () => {
      current = false;
      clearInterval(timer);
    };
  }, []);

  const handleNotClick = (not: Notification) => {
    setNotifications((list) => list.map((n) => (n.id === not.id ? { ...n, read: true } : n)));
    if (!not.read) readNotification(not.id).catch(() => {});
    setNotificationsAnchorEl(null);
    if (not.complexId) navigate(`/app/complejos/${not.complexId}/reservas/pendientes`);
  };

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: "#1E293B",
        color: "#FFFFFF",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: 64, px: { xs: 1.5, sm: 3 } }}>
        {/* Left: Sidebar Toggle or Logo */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {!withoutSidebar ? (
            <IconButton
              color="inherit"
              edge="start"
              onClick={sideBarOpenHandler}
              sx={{ mr: 1 }}
              aria-label="Abrir menú"
            >
              {isSideBarOpen ? <ChevronLeftIcon /> : <MenuIcon />}
            </IconButton>
          ) : null}

          <Box
            component={RouterLink}
            to="/app/complejos"
            sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <Box
              component="img"
              src={logoHorizontal}
              alt="RentNow"
              sx={{ height: 32, display: "block" }}
            />
          </Box>
        </Stack>

        {/* Center: Current Complejo Badge */}
        {currentComplejo?.name && (
          <Chip
            icon={<StadiumIcon sx={{ color: "primary.main !important" }} />}
            label={currentComplejo.name}
            sx={{
              bgcolor: "rgba(255, 255, 255, 0.08)",
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "0.85rem",
              borderRadius: 2,
              display: { xs: "none", sm: "inline-flex" },
            }}
          />
        )}

        {/* Right: Actions */}
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title="Centro de Ayuda">
            <IconButton
              color="inherit"
              component={RouterLink}
              to="/app/ayuda"
              sx={{ "&:hover": { color: "primary.main" } }}
            >
              <HelpOutlineIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Notificaciones de Reservas">
            <IconButton
              color="inherit"
              onClick={(e) => setNotificationsAnchorEl(e.currentTarget)}
              sx={{ "&:hover": { color: "primary.main" } }}
            >
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Cerrar Sesión">
            <IconButton
              color="inherit"
              onClick={handleLogout}
              sx={{ "&:hover": { color: "error.main" } }}
            >
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>

      {/* Notifications Popover */}
      <Popover
        open={openNots}
        anchorEl={notificationsAnchorEl}
        onClose={() => setNotificationsAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{ sx: { width: 340, maxHeight: 420, borderRadius: 2, mt: 1 } }}
      >
        <Box sx={{ p: 2, bgcolor: "#F8FAFC" }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle1" fontWeight={700}>
              Notificaciones
            </Typography>
            {unreadCount > 0 && (
              <Chip label={`${unreadCount} nuevas`} size="small" color="primary" sx={{ fontWeight: 600 }} />
            )}
          </Stack>
        </Box>
        <Divider />
        <List sx={{ p: 0 }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 3, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary">
                No tienes notificaciones pendientes.
              </Typography>
            </Box>
          ) : (
            notifications.map((not) => (
              <ListItemButton
                key={not.id}
                onClick={() => handleNotClick(not)}
                sx={{
                  bgcolor: !not.read ? "rgba(245, 158, 11, 0.08)" : "transparent",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  py: 1.5,
                }}
              >
                {!not.read && (
                  <ListItemIcon sx={{ minWidth: 20 }}>
                    <CircleIcon sx={{ fontSize: 8, color: "primary.main" }} />
                  </ListItemIcon>
                )}
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={!not.read ? 700 : 500}>
                      {not.message}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary" display="block">
                      {[not.spaceName, not.startTime && dateTime(not.startTime), not.endTime && time(not.endTime)]
                        .filter(Boolean)
                        .join(" · ")}
                    </Typography>
                  }
                />
              </ListItemButton>
            ))
          )}
        </List>
      </Popover>
    </AppBar>
  );
}
