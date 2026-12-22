import React, { useState } from "react";
import Sidebar from "../Sidebar";
import Navbar from "../Navbar";
import { Container, Backdrop, Box, Toolbar } from "@mui/material";
import Title from "../../utils/Title/Title";

export default function LayoutWithSidebar({ title, breadcrumbs, children }) {
  const [isSBOpen, setIsSBOpen] = useState(true);

  const sideBarOpenHandler = () => {
    setIsSBOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Navbar
        sideBarOpenHandler={sideBarOpenHandler}
        isSideBarOpen={isSBOpen}
      />
      <Sidebar
        sideBarOpenHandler={sideBarOpenHandler}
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
