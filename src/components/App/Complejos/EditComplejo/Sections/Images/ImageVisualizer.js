import React, { useState, useEffect } from "react";
import {
  Grid,
  Card,
  CardMedia,
  IconButton,
  Box,
  Typography,
  Alert,
  AlertTitle,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ImageUploader from "components/App/Complejos/RegisterComplejo/Steps/Fotos/ImageUploader";
import { useParams } from "react-router-dom";
import { updateComplejoApi } from "api/complejos";
import Dialog from "components/utils/Dialog/Dialog";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";

const ImageVisualizer = ({ fotos: initialFotos = [] }) => {
  const [fotos, setFotos] = useState([]);
  const { idComplejo } = useParams();
  const [open, setOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const [alert, setAlert] = useState({
    open: false,
    text: "",
    type: "info",
  });

  useEffect(() => {
    setFotos(initialFotos || []);
  }, [initialFotos]);

  const handleComplejoImageUpdate = async (fotosToSave) => {
    const result = await updateComplejoApi({ fotos: fotosToSave }, idComplejo);
    if (result.status === "OK") {
      setAlert({
        open: true,
        text: "Fotos actualizadas con éxito",
        type: "success",
      });
    } else {
      setAlert({
        open: true,
        text: result.message || "Error al actualizar fotos",
        type: "error",
      });
    }
  };

  const getUrls = React.useCallback((urls) => {
    setFotos((old) => {
      const newFotos = [...old, ...urls];
      handleComplejoImageUpdate(newFotos);
      return newFotos;
    });
  }, [idComplejo]);

  const handleDeleteConfirm = () => {
    if (selectedImageIndex === null) return;
    const newFotos = [...fotos];
    newFotos.splice(selectedImageIndex, 1);
    setFotos(newFotos);
    handleComplejoImageUpdate(newFotos);
    setOpen(false);
    setSelectedImageIndex(null);
  };

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      {/* Existing Photos Grid */}
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: "#0F172A" }}>
        Fotos Actuales ({fotos.length}/5)
      </Typography>

      {fotos.length === 0 ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          No tienes fotos cargadas para este complejo. Agrega imágenes para que los clientes puedan apreciarlo.
        </Alert>
      ) : (
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {fotos.map((foto, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  border: "1px solid #E2E8F0",
                  '&:hover .overlay-actions': {
                    opacity: 1,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={foto}
                  alt={`Foto ${index + 1}`}
                  sx={{ objectFit: "cover" }}
                />

                <Box
                  className="overlay-actions"
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(15, 23, 42, 0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    opacity: 0,
                    transition: "opacity 0.2s ease",
                  }}
                >
                  <Tooltip title="Ver tamaño completo">
                    <IconButton
                      component="a"
                      href={foto}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ backgroundColor: "#FFFFFF", color: "#0F172A", '&:hover': { backgroundColor: "#F8FAFC" } }}
                    >
                      <OpenInNewIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Eliminar foto">
                    <IconButton
                      onClick={() => {
                        setSelectedImageIndex(index);
                        setOpen(true);
                      }}
                      sx={{ backgroundColor: "#EF4444", color: "#FFFFFF", '&:hover': { backgroundColor: "#DC2626" } }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Upload More Photos */}
      {fotos.length < 5 ? (
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: "#334155" }}>
            Agregar más fotos (máx. {5 - fotos.length} adicionales)
          </Typography>
          <ImageUploader
            maxFiles={5 - fotos.length}
            url={`complejos/${idComplejo}/imagenes-complejo`}
            getUrls={getUrls}
          />
        </Box>
      ) : (
        <Alert severity="info" sx={{ mt: 2 }}>
          Has alcanzado el límite máximo de 5 fotos. Elimina alguna si deseas subir una nueva.
        </Alert>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        title="¿Deseas eliminar esta foto?"
        open={open}
        setOpen={setOpen}
        size="sm"
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="body1" sx={{ color: "#64748B", mb: 3 }}>
            La imagen será eliminada de tu complejo y ya no se mostrará a los clientes.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button variant="outlined" color="secondary" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="contained" color="error" onClick={handleDeleteConfirm}>
              Eliminar
            </Button>
          </Box>
        </Box>
      </Dialog>

      <AlertCustom
        type={alert.type}
        text={alert.text}
        open={alert.open}
        setOpen={(open) => setAlert((prev) => ({ ...prev, open }))}
      />
    </Box>
  );
};

export default ImageVisualizer;