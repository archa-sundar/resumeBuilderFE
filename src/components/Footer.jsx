import React from "react";
import { Box, Typography, Container, IconButton } from "@mui/material";

import {
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaFacebookSquare,
  FaWhatsapp
} from "react-icons/fa";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#626B3F",
        color: "#fff",
        py: 5,
        px: 3,
      }}
    >
      <Box sx={{width:"100% ", px:2}}>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 5,
          }}
        >
          {/* Left Section */}
          <Box sx={{ maxWidth: 500 }}>
            <Typography variant="h4"  sx={{fontWeight:"bold",mb:2}}>
              AI rBuilder
            </Typography>

            <Typography
              variant="body1"
              sx={{ lineHeight: 1.6, textAlign: "justify" }}
            >
              An AI Powered Resume Builder is a web application
              that helps users create professional resumes quickly
              and efficiently using artificial intelligence.
              Traditional resume creation can be time-consuming
              and difficult, especially for freshers who may not
              know the correct format or keywords required for
              modern recruitment systems.
            </Typography>
          </Box>

          {/* Right Section */}
          <Box sx={{ minWidth: 250 }}>
            <Typography variant="h5" sx={{fontWeight:"bold",mb:2}}>
              Contact Us
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <FaEnvelope />
              <Typography>resumebuilder@gmail.com</Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FaPhone />
              <Typography>9087654321</Typography>
            </Box>

            <Typography variant="h6" fontWeight="bold" mt={3} mb={1}>
              Connect With Us
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton sx={{ color: "white" }}>
                <FaInstagram />
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <FaFacebookSquare />
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <FaWhatsapp />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* Bottom Section */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 4,
          }}
        >
          <Typography textAlign="center" fontWeight="bold" variant="body1">
            Designed & built with using React
          </Typography>
        </Box>

      </Box>
    </Box>
  );
};

export default Footer;