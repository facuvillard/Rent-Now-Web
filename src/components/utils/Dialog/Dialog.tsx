import React from "react";
import {
  Dialog as DialogMaterial,
  DialogTitle,
  DialogContent,
  Typography,
  Divider,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface ModalProps {
  children: React.ReactNode;
  title: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export default function Modal({ children, title, open, setOpen, size = "sm" }: ModalProps) {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <DialogMaterial
      fullWidth
      maxWidth={size}
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 700, color: "#0F172A" }}>
          {title}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          size="small"
          sx={{ color: "#94A3B8" }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent sx={{ p: 2.5 }}>{children}</DialogContent>
    </DialogMaterial>
  );
}
