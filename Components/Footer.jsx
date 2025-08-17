import React from "react";
import { Box, Typography, Container, Grid, Link, Divider } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#004d4d", // darker teal for premium feel
        color: "white",
        pt: 6,
        pb: 3,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Column 1 */}
          <Grid item xs={12} sm={4}>
            <Typography
              variant="h5"
              gutterBottom
              sx={{ fontWeight: "bold", letterSpacing: 1 }}
            >
              FURNIQUE
            </Typography>
            <Typography
              variant="body2"
              sx={{ lineHeight: 1.8, color: "rgba(255,255,255,0.7)" }}
            >
              Bringing comfort and elegance to your living spaces with premium
              furniture, crafted with passion and quality.
            </Typography>
          </Grid>

          {/* Column 2 */}
          <Grid item xs={12} sm={4}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", mb: 2 }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {["Home", "Services", "Collection", "Contact"].map((text) => (
                <Link
                  key={text}
                  href="#"
                  underline="hover"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    transition: "0.3s",
                    "&:hover": { color: "#ffd700", pl: 1 }, // gold hover + slight slide
                  }}
                >
                  {text}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Column 3 */}
          <Grid item xs={12} sm={4}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", mb: 2 }}
            >
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>JISHNU PR</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              📍 Thrissur, Kerala
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              📞 +91 8129485299
            </Typography>
            <Typography variant="body2">✉️ info@furnique.com</Typography>
          </Grid>
        </Grid>

        {/* Divider & Bottom copyright */}
        <Divider sx={{ backgroundColor: "#f3f7f7ff", my: 3 }} />

        <Box textAlign="center">
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.6)" }}>
            © {new Date().getFullYear()} <strong>FURNIQUE</strong>. All rights
            reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;

