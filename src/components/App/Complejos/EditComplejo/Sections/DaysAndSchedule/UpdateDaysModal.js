import React from "react";
import { Button, Typography, Box, Stack } from "@mui/material";

const UpdateDaysModal = ({ text, updateHandler, setOpen }) => {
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
          color="primary"
          variant="contained"
          onClick={() => {
            updateHandler();
            setOpen(false);
          }}
        >
          Confirmar
        </Button>
      </Stack>
    </Box>
  );
};

export default UpdateDaysModal;
