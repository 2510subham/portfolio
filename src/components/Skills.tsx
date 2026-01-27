import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  useTheme,
} from "@mui/material";

const Skills: React.FC = () => {
  const theme = useTheme();

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "JavaScript", level: 95, color: "#F7DF1E" },
        { name: "React", level: 90, color: "#61DAFB" },
        { name: "React Native", level: 85, color: "#61DAFB" },
        { name: "Expo", level: 85, color: "#3178C6" },
        { name: "Next.js", level: 80, color: "#000000" },
        { name: "HTML/CSS", level: 95, color: "#E34F26" },
        { name: "Material-UI", level: 85, color: "#007FFF" },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 95, color: "#339933" },
        { name: "GO", level: 95, color: "#3178C6" },
        { name: "Express.js", level: 85, color: "#000000" },
        { name: "GraphQL", level: 95, color: "#E10098" },
        { name: "REST APIs", level: 95, color: "#FF6B35" },
        { name: "Python", level: 80, color: "#3776AB" },
      ],
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "MongoDB", level: 85, color: "#47A248" },
        { name: "PostgreSQL", level: 90, color: "#336791" },
        { name: "Sqlite", level: 90, color: "#FF9900" },
        { name: "Git", level: 90, color: "#F05032" },
        { name: "Docker", level: 90, color: "#2496ED" },
        { name: "AWS", level: 70, color: "#FF9900" },
        { name: "Firebase", level: 80, color: "#FFCA28" },
      ],
    },
  ];

  const technologies = [
    "React",
    "TypeScript",
    "Node.js",
    "React Native",
    "Expo",
    "Python",
    "MongoDB",
    "PostgreSQL",
    "Express.js",
    "Next.js",
    "Angular.js",
    "GraphQL",
    "REST APIs",
    "Material-UI",
    "Git",
    "Docker",
    "AWS",
    "Firebase",
    "Redux",
    "Zustand",
    "Socket.io",
    "Mongoose",
  ];

  return (
    <Box
      id="skills"
      sx={{
        py: 10,
        backgroundColor: theme.palette.background.default,
        width: "100%",
        minHeight: "100vh",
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
          Skills & Technologies
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          A comprehensive overview of my technical expertise and proficiency
          levels
        </Typography>

        {/* Skill Categories with Progress Bars */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            mb: 8,
            justifyContent: "center",
          }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              sx={{
                p: 3,
                height: "100%",
                background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper}90 100%)`,
                border: `1px solid ${theme.palette.primary.main}20`,
              }}
            >
              <CardContent sx={{ p: 0 }}>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 3,
                    fontWeight: 600,
                    color: theme.palette.primary.main,
                  }}
                >
                  {category.title}
                </Typography>
                {category.skills.map((skill, skillIndex) => (
                  <Box key={skillIndex} sx={{ mb: 2 }}>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {skill.name}
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Technology Tags */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
            Technologies I Work With
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: 1.5, sm: 2 },
              justifyContent: "center",
              maxWidth: { xs: "100%", sm: 900, md: 1000 },
              mx: "auto",
              px: { xs: 2, sm: 0 },
            }}
          >
            {technologies.map((tech, index) => (
              <Chip
                key={index}
                label={tech}
                variant={index % 3 === 0 ? "filled" : "outlined"}
                color={index % 2 === 0 ? "primary" : "secondary"}
                sx={{
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  "&:hover": {
                    transform: "scale(1.05)",
                    transition: "transform 0.2s ease-in-out",
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Skills;
