import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Chip,
  useTheme,
  keyframes,
} from "@mui/material";
import { Download, GitHub, LinkedIn, Email } from "@mui/icons-material";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const Hero: React.FC = () => {
  const theme = useTheme();

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box
      id="hero"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Animation */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, ${theme.palette.primary.main}20 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, ${theme.palette.secondary.main}20 0%, transparent 50%),
                           radial-gradient(circle at 40% 80%, ${theme.palette.primary.main}15 0%, transparent 50%)`,
          animation: `${float} 6s ease-in-out infinite`,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{ position: "relative", zIndex: 1, px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Box sx={{ flex: "1 1 50%" }}>
            <Box
              sx={{
                animation: `${fadeInUp} 1s ease-out`,
              }}
            >
              <Typography
                variant="h5"
                color="primary"
                sx={{ mb: 2, fontWeight: 500 }}
              >
                Hello 👋, I'm
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  mb: 2,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontWeight: 800,
                }}
              >
                Subham Agarwal
              </Typography>
              <Typography
                variant="h3"
                color="text.secondary"
                sx={{ mb: 3, fontWeight: 400 }}
              >
                Full Stack Developer
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 4, lineHeight: 1.6, maxWidth: 500 }}
              >
                Passionate about creating exceptional digital experiences with
                modern technologies. I build scalable web applications and love
                solving complex problems.
              </Typography>

              <Box sx={{ mb: 4, display: "flex", flexWrap: "wrap", gap: 1 }}>
                <Chip label="React" color="primary" variant="outlined" />
                <Chip label="TypeScript" color="primary" variant="outlined" />
                <Chip label="Node.js" color="primary" variant="outlined" />
                <Chip label="Python" color="primary" variant="outlined" />
                <Chip label="Postgres" color="primary" variant="outlined" />
              </Box>

              <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                  }}
                  href="https://drive.google.com/file/d/1Weqxz8CHCivilnN6XheT8cyV872Di95n/view" // Replace with your actual CV path
                  target="_blank"
                >
                  Download CV
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={scrollToContact}
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                  }}
                >
                  Contact Me
                </Button>
              </Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  startIcon={<GitHub />}
                  href="https://github.com/2510subham"
                  target="_blank"
                  color="inherit"
                  sx={{ fontWeight: 600 }}
                >
                  GitHub
                </Button>
                <Button
                  startIcon={<LinkedIn />}
                  href="https://www.linkedin.com/in/subham-agarwal-7553651a1/"
                  target="_blank"
                  color="inherit"
                  sx={{ fontWeight: 600 }}
                >
                  LinkedIn
                </Button>
                <Button
                  startIcon={<Email />}
                  href="mailto:subhamagarwal400@gmail.com"
                  color="inherit"
                  sx={{ fontWeight: 600 }}
                >
                  Email
                </Button>
              </Box>
            </Box>
          </Box>

          <Box sx={{ flex: "1 1 50%" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                animation: `${fadeInUp} 1s ease-out 0.3s both`,
              }}
            >
              <Avatar
                src="/screenshot.jpg" // Replace with your actual photo
                alt="Subham Agarwal"
                sx={{
                  width: { xs: 250, md: 350 },
                  height: { xs: 250, md: 350 },
                  boxShadow: `0 20px 60px ${theme.palette.primary.main}30`,
                  border: `4px solid ${theme.palette.primary.main}40`,
                  animation: `${float} 3s ease-in-out infinite`,
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
