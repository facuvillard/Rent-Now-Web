import React from "react";
import { Snackbar, Alert, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface AlertProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  type?: 'success' | 'error' | 'warning' | 'info';
  text?: string;
  duration?: number;
  infinite?: boolean;
  vertical?: 'top' | 'bottom';
  horizontal?: 'left' | 'center' | 'right';
}

const AlertCustom = ({
  open,
  setOpen,
  type = "info",
  text = "",
  duration = 3000,
  infinite = false,
  vertical = "top",
  horizontal = "center",
}: AlertProps) => {
  const handleClose = (_event?: unknown, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  const severity = type;

  return (
    <Snackbar
      anchorOrigin={{ vertical, horizontal }}
      open={open}
      autoHideDuration={infinite ? null : duration}
      onClose={handleClose}
    >
      <Alert
        elevation={6}
        variant="filled"
        severity={severity}
        action={
          <IconButton
            aria-label="close"
            color="inherit"
            size="small"
            onClick={handleClose}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
        sx={{
          borderRadius: 2,
          fontWeight: 500,
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
        }}
      >
        {text}
      </Alert>
    </Snackbar>
  );
};

export default AlertCustom;
