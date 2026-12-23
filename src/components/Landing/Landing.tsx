import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero/Hero";
import Features from "./Features/Features";
import About from "./About/About";
import Footer from "./Footer/Footer";
import FAQ from "./FAQ/FAQ";
import Contacto from "./Contacto/Contacto";
import { Box } from "@mui/material";

const Landing = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Contacto />
      <FAQ />
      <Footer />
    </Box>
  );
};

export default Landing;