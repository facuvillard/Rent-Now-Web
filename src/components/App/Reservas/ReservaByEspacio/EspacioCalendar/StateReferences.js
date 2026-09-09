import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import { estados, colorsByEstado } from "constants/reservas/constants";

const StateReferences = () => {
  const items = [
    { label: estados.confirmada, color: colorsByEstado[estados.confirmada] },
    { label: estados.enHorario, color: colorsByEstado[estados.enHorario] },
    { label: estados.enCurso, color: colorsByEstado[estados.enCurso] },
    { label: estados.finalizada, color: colorsByEstado[estados.finalizada] },
    { label: estados.cancelada, color: colorsByEstado[estados.cancelada] },
    { label: estados.sinConcurrencia, color: colorsByEstado[estados.sinConcurrencia] },
  ];

  return (
    <Box sx={{ p: 2, minWidth: 220 }}>
      <Typography variant="subtitle2" fontWeight={700} color="text.primary" gutterBottom>
        Estados de la Reserva
      </Typography>
      <Divider sx={{ mb: 1 }} />
      <List dense disablePadding>
        {items.map((item) => (
          <ListItem key={item.label} sx={{ py: 0.5, px: 0 }}>
            <ListItemIcon sx={{ minWidth: 28 }}>
              <CircleIcon sx={{ color: item.color, fontSize: 14 }} />
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ variant: "body2", fontWeight: 500 }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default StateReferences;
