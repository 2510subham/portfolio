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
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from "@mui/lab";
import { Work, School, Code, BusinessCenter } from "@mui/icons-material";

const Experience: React.FC = () => {
  const theme = useTheme();

  const experiences = [
    {
      type: "work",
      title: "Software Engineer",
      company: "Nrxen",
      period: "Feb'2024 - Present",
      location: "Kolkata, India",
      description:
        "Lead development of scalable web applications using React, Node.js, and cloud technologies. Mentored junior developers and collaborated with cross-functional teams to deliver high-quality software solutions. Managed project timelines and ensured adherence to best practices in software development. Delaing with client requirements and translating them into technical specifications.",
      technologies: [
        "React",
        "Node.js",
        "TypeScript",
        "Postgres",
        "React Native",
        "Docker",
      ],
      achievements: [
        "Successfully digitized and automated housekeeping operations for Indian Railway Workshop, improving operational transparency and task accountability.",
        "Implemented real-time notification features to keep stakeholders consistently updated on task progress and initiation.",
        "Designed a scalable backend using TypeScript, Node.js, GraphQL, and PostgreSQL for reliable and modular service delivery.",
        "Developed a task-tracking app enabling users to upload task completion photos with statuses and custom notes.",
        "Improved mobile responsiveness across all platforms",
        "Led a team of 3 developers.",
      ],
    },
    {
      type: "work",
      title: "SDE Intern",
      company: "Nrxen",
      period: "Aug'2023 - Jan'2024",
      location: "Kolkata, India",
      description:
        "Built scalable backend services using Node.js and MQTT, enabling reliable real-time communication for connected devices.",
      technologies: [
        "Next.js",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "GraphQL",
        "Redis",
      ],
      achievements: [
        "Optimized existing backend performance by integrating Redis for efficient data caching and faster response times.",
        "Automated JSON-to-database data pipelines, ensuring consistent and accurate data ingestion with minimal manual intervention.",
      ],
    },
    {
      type: "work",
      title: "Backend Developer Intern",
      company: "IELTS Proficiency",
      period: "Sept'2023 - Nov'2023",
      location: "Remote",
      description:
        "Developed robust RESTful APIs in Node.js for managing user accounts, restaurant data, and platform-wide data exchange.",
      technologies: ["React", "JavaScript", "CSS3", "Sass", "Webpack"],
      achievements: [
        "Implemented real-time logging and communication modules (messaging and email notifications) to enhance AR platform functionality and user engagement.",
        "Optimized backend performance with Redis caching and Sequelize ORM, ensuring efficient data operations and scalable service delivery.",
      ],
    },
    {
      type: "education",
      title: "Bachelor of Technology in Computer Science",
      company: "Omdayal Group of Institutions",
      period: "2020 - 2024",
      location: "Howrah, West Bengal, India",
      description:
        "Focused on software engineering, algorithms, and web development. Active member of the Coding Club and participated in various hackathons.",
      technologies: [
        "C++",
        "Python",
        "Object-Oriented Programming",
        "Database Systems",
        "Software Engineering",
      ],
      achievements: [
        "CGPA: 8.97/10",
        "Won 2nd place in University Hackathon 2023",
        "President of Coding Club",
      ],
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "work":
        return <Work />;
      case "education":
        return <School />;
      case "project":
        return <Code />;
      default:
        return <BusinessCenter />;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "work":
        return theme.palette.primary.main;
      case "education":
        return theme.palette.secondary.main;
      case "project":
        return theme.palette.success.main;
      default:
        return theme.palette.info.main;
    }
  };

  return (
    <Box
      id="experience"
      sx={{
        py: 10,
        backgroundColor: theme.palette.background.default,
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
          Experience & Education
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 8, maxWidth: 600, mx: "auto" }}
        >
          My professional journey and educational background that shaped my
          career
        </Typography>

        <Timeline position="alternate">
          {experiences.map((exp, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot
                  sx={{
                    backgroundColor: getIconColor(exp.type),
                    border: `3px solid ${getIconColor(exp.type)}40`,
                    p: 2,
                  }}
                >
                  {getIcon(exp.type)}
                </TimelineDot>
                {index < experiences.length - 1 && (
                  <TimelineConnector
                    sx={{
                      backgroundColor: `${theme.palette.primary.main}30`,
                      width: 3,
                    }}
                  />
                )}
              </TimelineSeparator>
              <TimelineContent sx={{ py: 2 }}>
                <Card
                  sx={{
                    maxWidth: 500,
                    margin: index % 2 === 0 ? "0 0 0 auto" : "0 auto 0 0",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: `0 12px 24px ${getIconColor(exp.type)}20`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        mb: 1,
                        color: getIconColor(exp.type),
                      }}
                    >
                      {exp.title}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
                      {exp.company}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {exp.period} • {exp.location}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                      {exp.description}
                    </Typography>

                    {/* Technologies */}
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 1, fontWeight: 600 }}
                      >
                        Technologies & Skills:
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {exp.technologies.map((tech, techIndex) => (
                          <Chip
                            key={techIndex}
                            label={tech}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: getIconColor(exp.type),
                              color: getIconColor(exp.type),
                            }}
                          />
                        ))}
                      </Box>
                    </Box>

                    {/* Achievements */}
                    <Box>
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 1, fontWeight: 600 }}
                      >
                        Key Achievements:
                      </Typography>
                      <Box component="ul" sx={{ m: 0, pl: 2 }}>
                        {exp.achievements.map((achievement, achIndex) => (
                          <Typography
                            key={achIndex}
                            component="li"
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 0.5 }}
                          >
                            {achievement}
                          </Typography>
                        ))}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
};

export default Experience;
