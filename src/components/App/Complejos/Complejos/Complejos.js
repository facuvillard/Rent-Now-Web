import React, { useEffect, useState, useContext, useMemo } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Paper,
  Alert,
  AlertTitle,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import { getComplejosByUserApi } from "api/complejos";
import { AuthContext } from "Auth/Auth";
import * as Routes from "constants/routes";
import { Link } from "react-router-dom";
import CardComplejo from "./CardComplejo";

const Complejos = () => {
  const { currentUser } = useContext(AuthContext);
  const [complejos, setComplejos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!currentUser) {
      setIsLoading(false);
      return;
    }
    getComplejosByUserApi(currentUser).then((response) => {
      if (response && response.status === "OK") {
        setComplejos(response.data || []);
      }
      setIsLoading(false);
    });
  }, [currentUser]);

  const filteredComplejos = useMemo(() => {
    if (!searchTerm.trim()) return complejos;
    const term = searchTerm.toLowerCase();
    return complejos.filter((c) =>
      c.nombre?.toLowerCase().includes(term) ||
      c.direccion?.toLowerCase().includes(term) ||
      c.ubicacion?.ciudad?.toLowerCase().includes(term)
    );
  }, [complejos, searchTerm]);

  return (
    <Box sx={{ pb: 8 }}>
      {/* Search and Action Bar */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="Buscar complejo por nombre o ciudad..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#94A3B8" }} />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: { sm: 320 } }}
        />

        <Button
          component={Link}
          to={Routes.REGISTRAR_COMPLEJO}
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ px: 3, py: 1.2, fontWeight: 700 }}
        >
          Nuevo Complejo
        </Button>
      </Box>

      {/* Loading State */}
      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 12 }}>
          <CircularProgress color="primary" />
        </Box>
      ) : complejos.length === 0 ? (
        /* Empty State */
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 4,
            border: "1px dashed #CBD5E1",
            backgroundColor: "#FFFFFF",
            maxWidth: 500,
            mx: "auto",
            my: 4,
          }}
        >
          <SportsSoccerIcon sx={{ fontSize: 64, color: "#F59E0B", mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#0F172A", mb: 1 }}>
            No tienes complejos registrados
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748B", mb: 3 }}>
            Registra tu primer complejo deportivo para comenzar a gestionar canchas, reservas y calendarios.
          </Typography>
          <Button
            component={Link}
            to={Routes.REGISTRAR_COMPLEJO}
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            Registrar mi primer complejo
          </Button>
        </Paper>
      ) : (
        /* Complejos Grid */
        <>
          {filteredComplejos.length === 0 ? (
            <Alert severity="info" sx={{ mt: 2 }}>
              No se encontraron complejos que coincidan con "<strong>{searchTerm}</strong>".
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {filteredComplejos.map((complejo) => (
                <Grid item key={complejo.id} xs={12} sm={6} md={4}>
                  <CardComplejo complejo={complejo} />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}
    </Box>
  );
};

export default Complejos;
