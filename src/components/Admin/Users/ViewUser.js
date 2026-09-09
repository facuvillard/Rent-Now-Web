import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Grid,
  Box,
  Chip,
} from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

export default function ViewUser({ user }) {
  return (
    <Box sx={{ py: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.light", color: "primary.contrastText" }}>
                  <AccountCircleOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Nombres" secondary={user.nombres || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "info.light", color: "info.contrastText" }}>
                  <MailOutlineOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Email" secondary={user.email || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light", color: "warning.contrastText" }}>
                  <LocationCityOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Provincia" secondary={user.provincia || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "error.light", color: "error.contrastText" }}>
                  <LocationOnOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Dirección" secondary={user.direccion || "-"} />
            </ListItem>
          </List>
        </Grid>

        <Grid item xs={12} sm={6}>
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.light", color: "primary.contrastText" }}>
                  <AccountCircleOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Apellidos" secondary={user.apellidos || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "success.light", color: "success.contrastText" }}>
                  <AdminPanelSettingsIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Rol"
                secondary={
                  <Chip
                    label={user.roles?.[0] || "Usuario"}
                    size="small"
                    color="primary"
                    sx={{ mt: 0.5, fontWeight: 600 }}
                  />
                }
              />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light", color: "warning.contrastText" }}>
                  <LocationCityOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Ciudad" secondary={user.ciudad || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "success.light", color: "success.contrastText" }}>
                  <PhoneOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Teléfono" secondary={user.nroTelefono || "-"} />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </Box>
  );
}
