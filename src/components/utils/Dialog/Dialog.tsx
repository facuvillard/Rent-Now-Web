import type { ReactNode } from 'react';
import { Dialog, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useIsPhone } from '../useIsPhone';

interface Props {
  title: string;
  open: boolean;
  onClose: () => void;
  /** Un formulario ocupa toda la pantalla del teléfono: el teclado no lo tapa. */
  form?: boolean;
  /** DialogContent y DialogActions. */
  children: ReactNode;
}

export default function Modal({ title, open, onClose, form = false, children }: Props) {
  const phone = useIsPhone();
  return (
    <Dialog fullWidth fullScreen={form && phone} maxWidth={form ? 'sm' : 'xs'} open={open} onClose={onClose}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, pr: 1.5 }}>
        {title}
        <IconButton aria-label="Cerrar" onClick={onClose}><CloseIcon /></IconButton>
      </DialogTitle>
      {children}
    </Dialog>
  );
}

/** Para un <form> dentro del diálogo: el contenido se desplaza y los botones quedan fijos abajo. */
export const dialogForm = { display: 'flex', flexDirection: 'column', minHeight: 0, flexGrow: 1, '& .MuiDialogContent-root': { pt: '8px !important' } } as const;
