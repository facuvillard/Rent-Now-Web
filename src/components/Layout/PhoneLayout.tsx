import type { ReactNode } from 'react';
import { Box, Toolbar } from '@mui/material';
import BottomNav from './BottomNav';
import PhoneBar from './PhoneBar';

export default function PhoneLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <PhoneBar title={title} />
      <Toolbar />
      <Box component="main" sx={{ p: 1.5, pb: 11 }}>{children}</Box>
      <BottomNav />
    </Box>
  );
}
