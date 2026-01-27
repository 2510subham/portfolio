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
} from "@mui/material";
import { Launch, GitHub, ArrowForward } from "@mui/icons-material";

const Projects: React.FC = () => {
  const theme = useTheme();

  const projects = [
    {
      title: "Chatlytic AI",
      description:
        "Chatlytic AI is a Retrieval-Augmented Generation (RAG) powered chatbot designed to deliver accurate, context-aware responses using an organization’s own data instead of relying only on generic LLM knowledge. Unlike traditional AI chatbots that hallucinate, Chatlytic AI retrieves relevant information from a custom knowledge base using semantic search and vector embeddings, then generates responses grounded in that context.",
      image: "/chatlytic.png",
      technologies: [
        "Node.js with Express.js",
        "React.js",
        "MongoDB + Vector Store",
        "LLM + Embeddings + Semantic Search",
        "Retrieval-Augmented Generation (RAG)",
      ],
      liveUrl: "https://chatlytic.online",
      featured: true,
    },
    {
      title: "Reactube",
      description:
        "Reactube built is a web application that emulates the functionality and design of YouTube.Reactube web app offers search functionality  and  video  playback, mimicking the core features of YouTube.",
      image: "/reactube.png",
      technologies: ["React", "Typescript", "CSS", "Material-UI"],
      liveUrl: "https://bejewelled-bublanina-466589.netlify.app/",
      githubUrl: "https://github.com/2510subham/Reactube",
      featured: true,
    },
    {
      title: "Tour Management Site",
      description:
        "A comprehensive tour travel website that allows users to browse and book travel experiences Built with React.js for a responsive frontend and Node.js, Express.js, and MongoDB for efficient backend and data management.",
      image: "/tour.png",
      technologies: ["React", "TypeScript", "Nodejs", "Express.js", "MongoDB"],
      liveUrl: "https://nimble-taiyaki-c79aa7.netlify.app",
      githubUrl: "https://github.com/2510subham/Tour-fullStack",
      featured: true,
    },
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
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
            mb: 8,
          }}
        >
          {featuredProjects.map((project, index) => (
            <Card
              key={index}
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
                height="350"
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
                <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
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
                  {project.githubUrl && (
                    <IconButton
                      href={project.githubUrl}
                      target="_blank"
                      color="primary"
                    >
                      <GitHub />
                    </IconButton>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Other Projects */}
        <Typography variant="h4" align="center" sx={{ mb: 6, fontWeight: 600 }}>
          {/* More Projects */}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {otherProjects.map((project, index) => (
            <Card
              key={index}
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
                  {project.githubUrl && (
                    <IconButton
                      size="small"
                      href={project.githubUrl}
                      target="_blank"
                      color="primary"
                    >
                      <GitHub />
                    </IconButton>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;
