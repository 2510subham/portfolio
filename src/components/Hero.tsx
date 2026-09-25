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
  Stack,
} from "@mui/material";
import {
  Download,
  GitHub,
  LinkedIn,
  Email,
  ArrowOutward,
} from "@mui/icons-material";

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
        minHeight: "96vh",
        display: "flex",
        alignItems: "center",
        background: `radial-gradient(circle at 15% 20%, rgba(86, 245, 208, 0.16), transparent 35%),
          radial-gradient(circle at 90% 10%, rgba(114, 168, 255, 0.2), transparent 38%),
          linear-gradient(165deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 52%, #0f263f 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Animation */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, ${theme.palette.primary.main}20 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, ${theme.palette.secondary.main}20 0%, transparent 50%),
                           radial-gradient(circle at 40% 80%, ${theme.palette.primary.main}15 0%, transparent 50%)`,
          animation: `${float} 8s ease-in-out infinite`,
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
              <Chip
                label="FULL STACK DEVELOPER | 2+ YEARS"
                sx={{
                  mb: 3,
                  color: theme.palette.primary.main,
                  borderColor: `${theme.palette.primary.main}4d`,
                  backgroundColor: `${theme.palette.primary.main}12`,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                }}
                variant="outlined"
              />
              <Typography
                variant="h1"
                sx={{
                  mb: 2,
                  background: `linear-gradient(130deg, ${theme.palette.primary.main}, ${theme.palette.info.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                }}
              >
                Subham Agarwal
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  mb: 3,
                  fontWeight: 700,
                  color: theme.palette.text.primary,
                }}
              >
                I build production-ready web apps that ship fast and scale.
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  mb: 4,
                  lineHeight: 1.9,
                  maxWidth: 620,
                  fontSize: "1.06rem",
                }}
              >
                I specialize in React, Node.js, TypeScript, and cloud-native
                workflows. From product UX to backend reliability, I focus on
                measurable business outcomes: faster delivery, cleaner
                architecture, and better user retention.
              </Typography>

              <Box sx={{ mb: 4, display: "flex", flexWrap: "wrap", gap: 1 }}>
                <Chip label="React" color="primary" variant="outlined" />
                <Chip label="TypeScript" color="primary" variant="outlined" />
                <Chip label="Node.js" color="primary" variant="outlined" />
                <Chip label="GraphQL" color="primary" variant="outlined" />
                <Chip label="Postgres" color="primary" variant="outlined" />
                <Chip label="Docker" color="primary" variant="outlined" />
              </Box>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ mb: 4 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    borderRadius: 99,
                    px: 4,
                    py: 1.5,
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
                  endIcon={<ArrowOutward />}
                  sx={{
                    borderRadius: 99,
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                  }}
                >
                  Let's Work Together
                </Button>
              </Stack>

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
                position: "relative",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: { xs: 260, md: 370 },
                  height: { xs: 260, md: 370 },
                  borderRadius: "32px",
                  transform: "rotate(-7deg)",
                  background: `linear-gradient(145deg, ${theme.palette.primary.main}35, ${theme.palette.secondary.main}35)`,
                  filter: "blur(0.5px)",
                }}
              />
              <Avatar
                src="/screenshot.jpg" // Replace with your actual photo
                alt="Subham Agarwal"
                sx={{
                  width: { xs: 250, md: 350 },
                  height: { xs: 250, md: 350 },
                  boxShadow: `0 28px 70px ${theme.palette.primary.main}30`,
                  border: `4px solid ${theme.palette.primary.main}60`,
                  borderRadius: "30px",
                  position: "relative",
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
