import type { ReactNode } from "react";
import type { Breadcrumb } from "constants/breadcrumbs";
import React, { useState } from "react";
import Sidebar from "../Sidebar";
import Navbar from "../Navbar";
import { Container, Backdrop, Box, Toolbar } from "@mui/material";
import PhoneLayout from "../PhoneLayout";
import { useIsPhone } from "../../utils/useIsPhone";
import Title from "../../utils/Title/Title";

interface LayoutProps {
  title: string;
  breadcrumbs: Breadcrumb[];
  children: ReactNode;
}

export default function LayoutWithSidebar({ title, breadcrumbs, children }: LayoutProps) {
  const [isSBOpen, setIsSBOpen] = useState(true);

  const phone = useIsPhone();

  const sideBarOpenHandler = () => {
    setIsSBOpen((prev) => !prev);
  };

  if (phone) return <PhoneLayout title={title}>{children}</PhoneLayout>;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Navbar
        sideBarOpenHandler={sideBarOpenHandler}
        isSideBarOpen={isSBOpen}
      />
      <Sidebar
        isSideBarOpen={isSBOpen}
      />
      <Backdrop
        open={false}
        onClick={sideBarOpenHandler}
        sx={{ zIndex: (theme) => theme.zIndex.drawer - 1 }}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: "100%",
          p: { xs: 2, sm: 3 },
          overflowX: "hidden",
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
