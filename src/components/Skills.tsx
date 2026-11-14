import React from "react";
import {
  Box,
  Typography,
  Tooltip,
} from "@mui/material";
import {
  Package,
  Layers,
  Server,
  Database,
  Terminal,
  CheckCircle2,
} from "lucide-react";

interface LanguageStat {
  name: string;
  percent: number;
  color: string;
}

const languageStats: LanguageStat[] = [
  { name: "TypeScript", percent: 36.5, color: "#3178c6" },
  { name: "JavaScript", percent: 24.2, color: "#f1e05a" },
  { name: "Python", percent: 18.5, color: "#3572A5" },
  { name: "SQL (PostgreSQL / MySQL)", percent: 14.8, color: "#e38c00" },
  { name: "HTML & CSS", percent: 6.0, color: "#e34c26" },
];

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: { name: string; level?: string }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    icon: <Layers size={18} color="#58a6ff" />,
    description: "Component architecture, reactive states, responsive design & performance",
    skills: [
      { name: "React 19 / 18" },
      { name: "TypeScript" },
      { name: "React Native (Expo)" },
      { name: "Next.js" },
      { name: "Material-UI" },
      { name: "Tailwind CSS" },
      { name: "Zustand & Redux" },
      { name: "Vite & Webpack" },
    ],
  },
  {
    title: "Backend & Systems",
    icon: <Server size={18} color="#3fb950" />,
    description: "API microservices, asynchronous runtimes, real-time channels & ETL",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "GraphQL" },
      { name: "RESTful APIs" },
      { name: "Python" },
      { name: "Socket.io" },
      { name: "MQTT Broker" },
      { name: "JWT & Auth" },
    ],
  },
  {
    title: "Databases & AI Memory",
    icon: <Database size={18} color="#f0883e" />,
    description: "Relational modeling, vector search, distributed caching & ORM indexing",
    skills: [
      { name: "SQL (PostgreSQL & MySQL)" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis (Caching)" },
      { name: "Vector Databases (RAG)" },
      { name: "SQLite" },
      { name: "Sequelize ORM" },
      { name: "Mongoose" },
    ],
  },
  {
    title: "DevOps, Cloud & Tooling",
    icon: <Terminal size={18} color="#a371f7" />,
    description: "Containerization, CI/CD workflows, cloud primitives & source control",
    skills: [
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "AWS (S3, EC2)" },
      { name: "Linux / Bash" },
      { name: "Postman / Thunder" },
      { name: "CI/CD Pipelines" },
    ],
  },
];

export const Skills: React.FC = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
      {/* Header bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #21262d",
          pb: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Package size={18} color="#58a6ff" />
          <Typography sx={{ fontSize: "1.1rem", fontWeight: 600, color: "#e6edf3" }}>
            Tech Stack & Packages
          </Typography>
        </Box>
        <Typography sx={{ fontSize: "0.8rem", color: "#848d97" }}>
          Primary dependencies & tools
        </Typography>
      </Box>

      {/* GitHub Language Breakdown Bar */}
      <Box
        sx={{
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "6px",
          p: 2.5,
        }}
      >
        <Typography
          sx={{
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#e6edf3",
            mb: 1.5,
          }}
        >
          Languages Breakdown (Codebase Distribution)
        </Typography>

        {/* Multi-segment progress bar */}
        <Box
          sx={{
            display: "flex",
            height: 10,
            borderRadius: "6px",
            overflow: "hidden",
            mb: 2,
            backgroundColor: "#21262d",
          }}
        >
          {languageStats.map((stat) => (
            <Tooltip
              key={stat.name}
              title={`${stat.name}: ${stat.percent}%`}
              arrow
            >
              <Box
                sx={{
                  width: `${stat.percent}%`,
                  backgroundColor: stat.color,
                  transition: "opacity 0.15s",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.8 },
                }}
              />
            </Tooltip>
          ))}
        </Box>

        {/* Legend */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 1.5, sm: 2.5 },
            fontSize: "0.8125rem",
          }}
        >
          {languageStats.map((stat) => (
            <Box
              key={stat.name}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: stat.color,
                }}
              />
              <span style={{ fontWeight: 600, color: "#e6edf3" }}>{stat.name}</span>
              <span style={{ color: "#848d97" }}>{stat.percent}%</span>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Categories Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
          gap: 2.5,
        }}
      >
        {skillCategories.map((cat, i) => (
          <Box
            key={i}
            sx={{
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "6px",
              p: 2.5,
              transition: "border-color 0.15s ease",
              "&:hover": {
                borderColor: "#8b949e",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1 }}>
              {cat.icon}
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e6edf3",
                }}
              >
                {cat.title}
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "0.8rem",
                color: "#848d97",
                mb: 2,
                lineHeight: 1.4,
              }}
            >
              {cat.description}
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
              {cat.skills.map((skill, sIdx) => (
                <Box
                  key={sIdx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    backgroundColor: "#0d1117",
                    border: "1px solid #30363d",
                    color: "#c9d1d9",
                    borderRadius: "6px",
                    px: 1.2,
                    py: 0.5,
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    transition: "all 0.15s",
                    "&:hover": {
                      borderColor: "#58a6ff",
                      color: "#58a6ff",
                    },
                  }}
                >
                  <CheckCircle2 size={12} color="#3fb950" />
                  <span>{skill.name}</span>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Skills;
