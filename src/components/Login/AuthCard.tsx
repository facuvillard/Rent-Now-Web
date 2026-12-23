import type { ReactNode } from 'react';
import { Card, Typography } from '@mui/material';

/** Marco común del ingreso, el registro y la recuperación. */
export default function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card sx={{ p: { xs: 2.5, sm: 4 }, maxWidth: 420, mx: 'auto', mt: { sm: 4 } }}>
      <Typography variant="h1" sx={{ mb: 1 }}>{title}</Typography>
      {children}
    </Card>
  );
}
