import type { ReactNode } from 'react';
import { AppBar, Box, Container, Toolbar } from '@mui/material';
import logo from 'assets/img/logos/logo-horizontal-blanco.png';
import AuthCard from './AuthCard';

export default function AuthPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <AppBar position="static">
        <Container maxWidth="lg" disableGutters>
          <Toolbar><Box component="img" src={logo} alt="Rent Now" sx={{ height: 30 }} /></Toolbar>
        </Container>
      </AppBar>
      <Container component="main" sx={{ px: 2, py: 3 }}><AuthCard title={title}>{children}</AuthCard></Container>
    </>
  );
}
