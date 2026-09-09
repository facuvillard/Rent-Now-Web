import React from "react";
import { Button, Typography, Box, Stack } from "@mui/material";

const DeleteComplejoImage = ({ text, deleteHandler, setOpen }) => {
  return (
    <Box sx={{ p: 1 }}>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {text}
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" color="inherit" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button
          color="error"
          variant="contained"
          onClick={() => {
            deleteHandler();
            setOpen(false);
          }}
        >
          Eliminar Foto
        </Button>
      </Stack>
    </Box>
  );
};

export default DeleteComplejoImage;
