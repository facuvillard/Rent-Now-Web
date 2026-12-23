import type { ReactNode } from "react";
import type { Breadcrumb } from "constants/breadcrumbs";
import React from "react";
import Navbar from "../Navbar";
import { Container, Box, Toolbar } from "@mui/material";
import Title from "../../utils/Title/Title";

interface LayoutProps {
  title: string;
  breadcrumbs: Breadcrumb[];
  children: ReactNode;
}

export default function LayoutWithoutSidebar({ title, breadcrumbs, children }: LayoutProps) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", display: "flex", flexDirection: "column" }}>
      <Navbar withoutSidebar={true} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: "100%",
          p: { xs: 2, sm: 3 },
        }}
      >
        <Toolbar /> {/* Spacer below fixed Navbar */}
        <Container maxWidth="xl" sx={{ mt: 1, mb: 4, px: { xs: 1, sm: 2 } }}>
          {title && <Title titulo={title} breadcrumbs={breadcrumbs} />}
          {children}
        </Container>
      </Box>
    </Box>
  );
}
