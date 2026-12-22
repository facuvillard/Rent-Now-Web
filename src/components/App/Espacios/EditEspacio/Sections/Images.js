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
  Stack,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { ImageUploader } from "components/App/Complejos/RegisterComplejo/Steps/Fotos/ImageUploader";
import { useParams } from "react-router-dom";
import { updateEspacioApi } from "api/espacios";
import Dialog from "components/utils/Dialog/Dialog";
import DeleteComplejoImage from "components/App/Complejos/EditComplejo/Sections/Images/DeleteComplejoImage";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";

export default function Images({ fotos = [] }) {
  const [currentFotos, setCurrentFotos] = useState([]);
  const { idEspacio } = useParams();
  const [dialogContent, setDialogContent] = useState(null);
  const [open, setOpen] = useState(false);

  const [alertCustomOpen, setAlertCustomOpen] = useState(false);
  const [alertCustomType, setAlertCustomType] = useState("info");
  const [alertCustomText, setAlertCustomText] = useState("");

  useEffect(() => {
    setCurrentFotos(fotos || []);
  }, [fotos]);

  const handleUpdate = async (newFotos) => {
    try {
      const result = await updateEspacioApi({ foto: newFotos }, idEspacio);
      if (result.status === "OK") {
        setAlertCustomText("Imágenes actualizadas correctamente");
        setAlertCustomType("success");
        setAlertCustomOpen(true);
        setOpen(false);
        setCurrentFotos(newFotos);
      } else {
        setAlertCustomText(result.message || "Error al actualizar imágenes");
        setAlertCustomType("error");
        setAlertCustomOpen(true);
      }
    } catch (err) {
      setAlertCustomText(err.message || "Error de conexión");
      setAlertCustomType("error");
      setAlertCustomOpen(true);
    }
  };

  const getUrls = React.useCallback(
    (urls) => {
      const updated = [...currentFotos, ...urls];
      handleUpdate(updated);
    },
    [currentFotos]
  );

  const deleteHandler = (index) => {
    const newFotos = [...currentFotos];
    newFotos.splice(index, 1);
    handleUpdate(newFotos);
  };

  const deleteDialogHandler = (index) => {
    setDialogContent(
      <DeleteComplejoImage
        text="La imagen ya no se mostrará a los clientes en la búsqueda."
        setOpen={setOpen}
        deleteHandler={() => deleteHandler(index)}
      />
    );
    setOpen(true);
  };

  return (
    <Box sx={{ p: 1 }}>
      {currentFotos.length > 0 && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {currentFotos.map((foto, index) => (
            <Grid item xs={12} sm={6} md={4} key={foto + index}>
              <Card
                elevation={0}
                sx={{
                  position: "relative",
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={foto}
                  alt={`Espacio foto ${index + 1}`}
                  sx={{ objectFit: "cover" }}
                />
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    position: "absolute",
                    bottom: 8,
                    right: 8,
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(4px)",
                    borderRadius: 2,
                    p: 0.5,
                  }}
                >
                  <IconButton
                    size="small"
                    component="a"
                    href={foto}
                    target="_blank"
                    sx={{ color: "white" }}
                    title="Ver en pantalla completa"
                  >
                    <OpenInNewIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => deleteDialogHandler(index)}
                    title="Eliminar foto"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {currentFotos.length >= 3 ? (
        <Alert severity="info" sx={{ borderRadius: 2 }}>
          <AlertTitle sx={{ fontWeight: 600 }}>Límite de fotos alcanzado</AlertTitle>
          Has alcanzado el límite de fotos para este espacio. Elimina alguna para subir una nueva.
        </Alert>
      ) : (
        <Box>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Sube fotos de alta calidad mostrando el campo, iluminación y estado del césped/piso:
          </Typography>
          <ImageUploader
            maxFiles={3 - currentFotos.length}
            url={`espacios/${idEspacio}/imagenes-espacio`}
            getUrls={getUrls}
          />
        </Box>
      )}

      <Dialog
        title="¿Eliminar foto del espacio?"
        open={open}
        setOpen={setOpen}
        size="sm"
      >
        {dialogContent}
      </Dialog>

      <AlertCustom
        type={alertCustomType}
        text={alertCustomText}
        open={alertCustomOpen}
        setOpen={setAlertCustomOpen}
      />
    </Box>
  );
}
