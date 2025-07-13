import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  IconButton,
  Alert,
  Snackbar,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  GitHub,
  Code,
} from "@mui/icons-material";

const Contact: React.FC = () => {
  const theme = useTheme();
  const [showAlert, setShowAlert] = useState(false);

  const contactInfo = [
    {
      icon: <Email />,
      title: "Email",
      value: "subham@gmail.com",
      link: "mailto:subhamagarwal400@gmail.com",
    },
    {
      icon: <Phone />,
      title: "Phone",
      value: "+91  9433 214 282",
      link: "tel:+919433214282",
    },
    {
      icon: <LocationOn />,
      title: "Location",
      value: "Kolkata, WB, India",
      link: "https://maps.google.com",
    },
  ];

  const socialLinks = [
    {
      icon: <LinkedIn />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/subham-agarwal-7553651a1/",
      color: "#0077B5",
    },
    {
      icon: <GitHub />,
      name: "GitHub",
      url: "https://github.com/2510subham",
      color: "#333",
    },
    {
      icon: <Code />,
      name: "Leedcode",
      url: "https://leetcode.com/u/AgrwalSubham25102001/",
      color: "#1DA1F2",
    },
  ];

  return (
    <Box
      id="contact"
      sx={{
        py: 10,
        backgroundColor: theme.palette.background.paper,
        width: "100%",
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        {/* <Typography
          variant="h2"
          align="center"
          sx={{
            mb: 2,
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Get In Touch
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          Ready to bring your ideas to life? Let's discuss your next project and
          how we can work together
        </Typography> */}

        <Grid container spacing={6} justifyContent="center">
          {/* Contact Information - Now Full Width and Centered */}
          <Grid size={{ xs: 12, md: 8, lg: 6 }}>
            <Box sx={{ textAlign: "center", mb: 6 }}>
              <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
                Let's Connect
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 6, lineHeight: 1.8, maxWidth: 500, mx: "auto" }}
              >
                I'm always open to discussing new opportunities, interesting
                projects, or just having a chat about technology and
                development. Feel free to reach out!
              </Typography>
            </Box>

            {/* Contact Details */}
            <Box sx={{ mb: 6 }}>
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  component="a"
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    mb: 3,
                    textDecoration: "none",
                    transition: "all 0.3s ease-in-out",
                    background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
                    border: `1px solid ${theme.palette.primary.main}20`,
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: `0 12px 24px ${theme.palette.primary.main}25`,
                      borderColor: theme.palette.primary.main,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          color: "white",
                          mr: 3,
                          fontSize: "1.5rem",
                        }}
                      >
                        {info.icon}
                      </Box>
                      <Box sx={{ textAlign: "left" }}>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {info.title}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {info.value}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            {/* Social Links */}
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h5" sx={{ mb: 4, fontWeight: 600 }}>
                Follow My Journey
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: 3,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                {socialLinks.map((social, index) => (
                  <Box key={index} sx={{ textAlign: "center" }}>
                    <IconButton
                      component="a"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        width: 64,
                        height: 64,
                        mb: 1,
                        background: `linear-gradient(45deg, ${social.color}15, ${social.color}25)`,
                        border: `2px solid ${social.color}30`,
                        color: social.color,
                        "&:hover": {
                          background: `linear-gradient(45deg, ${social.color}, ${social.color}dd)`,
                          color: "white",
                          transform: "translateY(-6px) scale(1.05)",
                          boxShadow: `0 12px 24px ${social.color}40`,
                        },
                        transition: "all 0.3s ease-in-out",
                      }}
                    >
                      {social.icon}
                    </IconButton>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        fontWeight: 500,
                        textTransform: "capitalize",
                      }}
                    >
                      {social.name}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box
          sx={{
            mt: 8,
            pt: 4,
            borderTop: `1px solid ${theme.palette.primary.main}20`,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Subham Agarwal. Built with React,
            TypeScript, and Material-UI.
          </Typography>
        </Box>
      </Container>

      {/* Success Alert */}
      <Snackbar
        open={showAlert}
        autoHideDuration={6000}
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setShowAlert(false)}
          severity="success"
          sx={{
            width: "100%",
            borderRadius: 2,
            "& .MuiAlert-icon": {
              fontSize: "1.5rem",
            },
          }}
        >
          🎉 Success! Thank you for subscribing to my newsletter. You'll receive
          updates about my latest projects and insights!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
