import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Grid,
  Button,
  Card,
  CardMedia,
  Box,
  Typography,
  Stack,
  Divider,
} from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MapIcon from "@mui/icons-material/Map";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import PhotoIcon from "@mui/icons-material/Photo";
import { GOOGLE_MAP_KEY } from "../../../constants/apiKeys";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export default function ViewComplejo({ complejo, setOpenDrawer, setDrawerContent }) {
  const verFotosHandler = () => {
    setDrawerContent(
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Fotos del Complejo: {complejo.nombre}
        </Typography>
        <Grid container spacing={2}>
          {(complejo.fotos || []).map((foto, idx) => (
            <Grid item xs={12} sm={6} md={4} key={foto + idx}>
              <Card elevation={0} sx={{ borderRadius: 2, overflow: "hidden", border: "1px solid", borderColor: "divider" }}>
                <CardMedia component="img" height={240} image={foto} sx={{ objectFit: "cover" }} />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
    setOpenDrawer(true);
  };

  const verUbicacionHandler = () => {
    const lat = complejo.ubicacion?.latlng?.latitude || -31.4201;
    const lng = complejo.ubicacion?.latlng?.longitude || -64.1888;
    const geoPoint = { lat, lng };

    setDrawerContent(
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Ubicación en el Mapa: {complejo.ubicacion?.calle} {complejo.ubicacion?.numero}, {complejo.ubicacion?.ciudad}
        </Typography>
        <Box sx={{ width: "100%", height: 450, borderRadius: 2, overflow: "hidden" }}>
          <LoadScript googleMapsApiKey={GOOGLE_MAP_KEY}>
            <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} center={geoPoint} zoom={16}>
              <Marker position={geoPoint} />
            </GoogleMap>
          </LoadScript>
        </Box>
      </Box>
    );
    setOpenDrawer(true);
  };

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
              <ListItemText
                primary="Dueño / Administrador"
                secondary={complejo.usuarios?.[0]?.nombre || "No asignado"}
              />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "info.light", color: "info.contrastText" }}>
                  <MailOutlineOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Email de Contacto" secondary={complejo.email || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "primary.main", color: "#fff" }}>
                  <FacebookIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Facebook" secondary={complejo.redes?.facebook || "No informado"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "error.light", color: "error.contrastText" }}>
                  <LocationOnOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Dirección"
                secondary={
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    startIcon={<MapIcon />}
                    onClick={verUbicacionHandler}
                    sx={{ mt: 0.5, borderRadius: 1.5 }}
                  >
                    Ver mapa interactivo
                  </Button>
                }
              />
            </ListItem>
          </List>
        </Grid>

        <Grid item xs={12} sm={6}>
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "success.light", color: "success.contrastText" }}>
                  <PhoneOutlinedIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Teléfono" secondary={complejo.telefono || "-"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "secondary.main", color: "#fff" }}>
                  <InstagramIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Instagram" secondary={complejo.redes?.instagram || "No informado"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "info.main", color: "#fff" }}>
                  <TwitterIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="Twitter / X" secondary={complejo.redes?.twitter || "No informado"} />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "warning.light", color: "warning.contrastText" }}>
                  <PhotoIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Galería"
                secondary={
                  <Button
                    variant="outlined"
                    color="secondary"
                    size="small"
                    startIcon={<PhotoIcon />}
                    onClick={verFotosHandler}
                    sx={{ mt: 0.5, borderRadius: 1.5 }}
                  >
                    Ver {complejo.fotos?.length || 0} fotos
                  </Button>
                }
              />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </Box>
  );
}
