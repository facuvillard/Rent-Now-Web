import React from "react";
import { Box, Typography } from "@mui/material";
import { ImageUploader } from "./ImageUploader";
import { useFormikContext } from "formik";

const Fotos = (props) => {
  const { setFieldValue } = useFormikContext();

  const getUrls = React.useCallback((urls) => {
    setFieldValue("fotos", urls);
  }, [setFieldValue]);

  return (
    <Box sx={{ width: "100%", py: 2 }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: 700, mb: 1, color: "#0F172A" }}>
        Fotos del Complejo
      </Typography>
      <Typography variant="body2" align="center" sx={{ color: "#64748B", mb: 3 }}>
        Sube imágenes de las instalaciones para que tus clientes puedan conocer tu complejo.
      </Typography>

      <ImageUploader
        url={`complejos/${props.docRef?.id || 'nuevo'}/imagenes-complejo`}
        getUrls={getUrls}
      />
    </Box>
  );
};

export default Fotos;
