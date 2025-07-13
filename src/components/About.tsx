import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  useTheme,
  Grid2 as Grid,
} from "@mui/material";
import { Code, Brush, Speed, Security } from "@mui/icons-material";

const About: React.FC = () => {
  const theme = useTheme();

  const highlights = [
    {
      icon: <Code />,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable, and well-documented code following best practices.",
    },
    {
      icon: <Brush />,
      title: "UI/UX Focus",
      description:
        "Creating intuitive and visually appealing user interfaces with great user experience.",
    },
    {
      icon: <Speed />,
      title: "Performance",
      description:
        "Optimizing applications for speed and efficiency across all devices and platforms.",
    },
    {
      icon: <Security />,
      title: "Security",
      description:
        "Implementing robust security measures to protect applications and user data.",
    },
  ];

  const personalStats = [
    { label: "Years of Experience", value: "1.5+" },
    { label: "Projects Completed", value: "5+" },
    { label: "Happy Clients", value: "10+" },
    { label: "Technologies Mastered", value: "10+" },
  ];

  return (
    <Box
      id="about"
      sx={{
        py: 10,
        backgroundColor: theme.palette.background.paper,
        width: "100%",
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Typography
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
          About Me
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          Get to know more about my background, skills, and what drives my
          passion for development
        </Typography>

        <Grid container spacing={6}>
          {/* Personal Introduction */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
              My Story
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
              I'm a passionate full-stack developer with over 1.5 years of
              experience creating digital solutions that make a difference. My
              journey began with a curiosity about how websites work, which
              quickly evolved into a deep love for coding and problem-solving.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
              I specialize in modern web technologies including React, Node.js,
              and TypeScript. I believe in writing clean, maintainable code and
              creating user experiences that are both beautiful and functional.
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, and sharing knowledge with
              the developer community.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
              <Chip label="Problem Solver" color="primary" />
              <Chip label="Team Player" color="secondary" />
              <Chip
                label="Continuous Learner"
                color="primary"
                variant="outlined"
              />
              <Chip
                label="Tech Enthusiast"
                color="secondary"
                variant="outlined"
              />
            </Box>
          </Grid>

          {/* Stats */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
              Quick Stats
            </Typography>
            <Grid container spacing={3}>
              {personalStats.map((stat, index) => (
                <Grid size={{ xs: 6 }} key={index}>
                  <Card
                    sx={{
                      p: 2,
                      textAlign: "center",
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}10, ${theme.palette.secondary.main}10)`,
                      border: `1px solid ${theme.palette.primary.main}20`,
                    }}
                  >
                    <Typography
                      variant="h3"
                      color="primary"
                      sx={{ fontWeight: 700, mb: 1 }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* Highlights */}
        <Box sx={{ mt: 8 }}>
          <Typography
            variant="h4"
            align="center"
            sx={{ mb: 6, fontWeight: 600 }}
          >
            What I Bring to the Table
          </Typography>
          <Grid container spacing={4}>
            {highlights.map((highlight, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Card
                  sx={{
                    p: 3,
                    textAlign: "center",
                    height: "100%",
                    transition: "transform 0.3s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-8px)",
                    },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: "inline-flex",
                        p: 2,
                        borderRadius: "50%",
                        backgroundColor: `${theme.palette.primary.main}20`,
                        color: theme.palette.primary.main,
                        mb: 2,
                      }}
                    >
                      {highlight.icon}
                    </Box>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                      {highlight.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {highlight.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
