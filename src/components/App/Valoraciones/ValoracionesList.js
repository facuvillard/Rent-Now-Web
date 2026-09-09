import React, { useState, useEffect } from "react";
import MaterialTable from "material-table";
import {
  Box,
  Typography,
  Rating,
  Card,
  CardContent,
  Alert,
  AlertTitle,
  Stack,
  CircularProgress,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import moment from "moment";
import { useParams } from "react-router-dom";
import { getValoracionesByComplejoId } from "../../../api/valoraciones";

export default function ValoracionesList() {
  const [valoraciones, setValoraciones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { idComplejo } = useParams();

  useEffect(() => {
    setIsLoading(true);
    getValoracionesByComplejoId(idComplejo).then((response) => {
      if (response.status === "OK" && Array.isArray(response.data)) {
        setValoraciones(response.data);
      }
      setIsLoading(false);
    });
  }, [idComplejo]);

  const averageRating =
    valoraciones.length > 0
      ? (
          valoraciones.reduce((acc, curr) => acc + (curr.puntaje || 0), 0) /
          valoraciones.length
        ).toFixed(1)
      : null;

  return (
    <Box sx={{ py: 2 }}>
      {/* Header Summary */}
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={2}>
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Opiniones y Valoraciones
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Calificaciones dejadas por los usuarios que reservaron en tu complejo
              </Typography>
            </Box>

            {averageRating && (
              <Box display="flex" alignItems="center" gap={1.5} bgcolor="primary.light" p={1.5} borderRadius={2}>
                <Typography variant="h4" fontWeight={800} color="primary.contrastText">
                  {averageRating}
                </Typography>
                <Box>
                  <Rating value={parseFloat(averageRating)} precision={0.5} readOnly size="small" />
                  <Typography variant="caption" display="block" color="primary.contrastText">
                    {valoraciones.length} reseña(s)
                  </Typography>
                </Box>
              </Box>
            )}
          </Stack>
        </CardContent>
      </Card>

      <MaterialTable
        title="Listado de Calificaciones"
        data={valoraciones}
        columns={[
          {
            title: "FECHA",
            field: "fecha",
            render: (rowData) =>
              rowData.fecha
                ? moment(rowData.fecha.toDate ? rowData.fecha.toDate() : rowData.fecha).format("DD/MM/YYYY HH:mm")
                : "-",
          },
          {
            title: "CLIENTE",
            render: (rowData) =>
              `${rowData.cliente?.nombre || ""} ${rowData.cliente?.apellido || ""}`,
          },
          {
            title: "PUNTAJE",
            field: "puntaje",
            render: (rowData) => (
              <Box display="flex" alignItems="center" gap={1}>
                <Rating readOnly value={rowData.puntaje || 0} size="small" />
                <Typography variant="body2" fontWeight={600}>
                  {rowData.puntaje} / 5
                </Typography>
              </Box>
            ),
          },
          {
            title: "COMENTARIO",
            field: "comentario",
            render: (rowData) =>
              rowData.comentario ? (
                <Typography variant="body2" noWrap sx={{ maxWidth: 300 }}>
                  "{rowData.comentario}"
                </Typography>
              ) : (
                <Typography variant="caption" color="text.secondary">
                  Sin comentario
                </Typography>
              ),
          },
        ]}
        detailPanel={[
          {
            tooltip: "Ver comentario completo",
            render: (rowData) => (
              <Box sx={{ p: 2, bgcolor: "#F8FAFC" }}>
                {rowData.comentario ? (
                  <Typography variant="body2">
                    <strong>Comentario del cliente:</strong> "{rowData.comentario}"
                  </Typography>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    El cliente no dejó un comentario detallado para esta valoración.
                  </Typography>
                )}
              </Box>
            ),
          },
        ]}
        options={{
          pageSize: 10,
          exportButton: true,
        }}
      />
    </Box>
  );
}
