import type { FormEvent, ReactNode } from 'react';
import { Alert, Box, Button, Card, Typography } from '@mui/material';

interface Props {
  error: string;
  busy: boolean;
  submitLabel: string;
  onSubmit: (event: FormEvent) => void;
  children: ReactNode;
}

/** Formulario de una pantalla: angosto, con el botón al final. */
export default function FormCard({ error, busy, submitLabel, onSubmit, children }: Props) {
  return (
    <Card component="form" noValidate onSubmit={onSubmit} sx={{ maxWidth: 640, p: { xs: 2, sm: 3 } }}>
      {children}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Button type="submit" variant="contained" disabled={busy} sx={{ mt: 3, width: { xs: '100%', sm: 'auto' } }}>{submitLabel}</Button>
    </Card>
  );
}

export const FormHeading = ({ children }: { children: ReactNode }) => <Typography variant="h2" sx={{ mt: 4, mb: 1.5 }}>{children}</Typography>;

/** Campos de a dos en pantallas anchas. */
export const Fields = ({ children }: { children: ReactNode }) => (
  <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>{children}</Box>
);
