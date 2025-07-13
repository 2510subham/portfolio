import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  IconButton,
  useTheme,
  Grid,
} from "@mui/material";
import { Launch, GitHub, ArrowForward } from "@mui/icons-material";

const Projects: React.FC = () => {
  const theme = useTheme();

  const projects = [
    {
      title: "Reactube",
      description:
        "Reactube built is a web application that emulates the functionality and design of YouTube.Reactube web app offers search functionality and video playback, mimicking the core features of YouTube.",
      image: "/src/assets/reactube.png",
      technologies: ["React", "Typescript", "CSS", "Material-UI"],
      liveUrl: "https://bejewelled-bublanina-466589.netlify.app/",
      githubUrl: "https://github.com/2510subham/Reactube",
      featured: true,
    },
    {
      title: "Tour Management Site",
      description:
        "A comprehensive tour travel website that allows users to browse and book travel experiences",
      image: "/src/assets/tour.png",
      technologies: ["React", "TypeScript", "Nodejs", "Express.js", "MongoDB"],
      liveUrl: "https://nimble-taiyaki-c79aa7.netlify.app",
      githubUrl: "https://github.com/2510subham/Tour-fullStack",
      featured: true,
    },
    // {
    //   title: "Weather Dashboard",
    //   description:
    //     "A responsive weather dashboard with location-based forecasts, interactive maps, and data visualization using Chart.js.",
    //   image: "/api/placeholder/400/250",
    //   technologies: ["Vue.js", "Chart.js", "OpenWeather API", "Tailwind CSS"],
    //   liveUrl: "https://demo-weather.com",
    //   githubUrl: "https://github.com/username/weather",
    //   featured: false,
    // },
    // {
    //   title: "Social Media Analytics",
    //   description:
    //     "Analytics dashboard for social media metrics with data visualization, reporting features, and integration with multiple platforms.",
    //   image: "/api/placeholder/400/250",
    //   technologies: ["React", "D3.js", "Python", "Django", "Redis"],
    //   liveUrl: "https://demo-analytics.com",
    //   githubUrl: "https://github.com/username/analytics",
    //   featured: false,
    // },
    // {
    //   title: "Learning Management System",
    //   description:
    //     "Educational platform with course management, video streaming, progress tracking, and interactive quizzes.",
    //   image: "/api/placeholder/400/250",
    //   technologies: ["Next.js", "Prisma", "PostgreSQL", "AWS S3", "Stripe"],
    //   liveUrl: "https://demo-lms.com",
    //   githubUrl: "https://github.com/username/lms",
    //   featured: false,
    // },
    // {
    //   title: "Real Estate Platform",
    //   description:
    //     "Property listing platform with advanced search, virtual tours, and integrated mapping functionality.",
    //   image: "/api/placeholder/400/250",
    //   technologies: ["React", "Express.js", "MongoDB", "Mapbox", "Cloudinary"],
    //   liveUrl: "https://demo-realestate.com",
    //   githubUrl: "https://github.com/username/realestate",
    //   featured: false,
    // },
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <Box
      id="projects"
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
          Featured Projects
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          A showcase of my recent work and personal projects that demonstrate my
          skills and creativity
        </Typography>

        {/* Featured Projects */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {featuredProjects.map((project, index) => (
            <Grid xs={12} md={6} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: `0 20px 40px ${theme.palette.primary.main}20`,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={project.image}
                  alt={project.title}
                  sx={{
                    backgroundColor: theme.palette.primary.main + "20",
                  }}
                />
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mb: 3, lineHeight: 1.6 }}
                  >
                    {project.description}
                  </Typography>
                  <Box
                    sx={{ mb: 3, display: "flex", flexWrap: "wrap", gap: 1 }}
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    ))}
                  </Box>
                  <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
                    <Button
                      variant="contained"
                      startIcon={<Launch />}
                      href={project.liveUrl}
                      target="_blank"
                      sx={{ borderRadius: 2 }}
                    >
                      Live Demo
                    </Button>
                    <IconButton
                      href={project.githubUrl}
                      target="_blank"
                      color="primary"
                    >
                      <GitHub />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Other Projects */}
        <Typography variant="h4" align="center" sx={{ mb: 6, fontWeight: 600 }}>
          {/* More Projects */}
        </Typography>
        <Grid container spacing={3}>
          {otherProjects.map((project, index) => (
            <Grid xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 24px ${theme.palette.primary.main}15`,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={project.image}
                  alt={project.title}
                  sx={{
                    backgroundColor: theme.palette.primary.main + "20",
                  }}
                />
                <CardContent sx={{ flexGrow: 1, p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2, lineHeight: 1.5 }}
                  >
                    {project.description.substring(0, 100)}...
                  </Typography>
                  <Box
                    sx={{ mb: 2, display: "flex", flexWrap: "wrap", gap: 0.5 }}
                  >
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        variant="outlined"
                        color="primary"
                        sx={{ fontSize: "0.7rem" }}
                      />
                    ))}
                    {project.technologies.length > 3 && (
                      <Chip
                        label={`+${project.technologies.length - 3}`}
                        size="small"
                        variant="outlined"
                        color="secondary"
                        sx={{ fontSize: "0.7rem" }}
                      />
                    )}
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      size="small"
                      endIcon={<ArrowForward />}
                      href={project.liveUrl}
                      target="_blank"
                    >
                      View Project
                    </Button>
                    <IconButton
                      size="small"
                      href={project.githubUrl}
                      target="_blank"
                      color="primary"
                    >
                      <GitHub />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
