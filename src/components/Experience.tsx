import React from "react";
import {
  Box,
  Typography,
  Tooltip,
} from "@mui/material";
import {
  Tag,
  GitCommit,
  Calendar,
  Building,
  MapPin,
  GitPullRequest,
  Check,
} from "lucide-react";

interface ReleaseItem {
  version: string;
  isLatest?: boolean;
  role: string;
  company: string;
  period: string;
  location: string;
  commitHash: string;
  description: string;
  highlights: string[];
  technologies: string[];
  type: "work" | "education";
}

const releases: ReleaseItem[] = [
  {
    version: "v3.0.0",
    isLatest: true,
    role: "SDE 1",
    company: "Cozeva",
    period: "Nov 1, 2026 - Present",
    location: "Kolkata, India",
    commitHash: "c07e1fa",
    description:
      "Working as an SDE 1, developing high-performance data systems, automated workflows, and backend solutions using Python and SQL.",
    highlights: [
      "Joined Cozeva on November 1, 2026 as an SDE 1.",
      "Developing and optimizing backend data processing pipelines, automation scripts, and business logic with Python.",
      "Writing efficient SQL queries, data models, and database procedures for reliable data analytics.",
      "Collaborating with engineering pods to maintain high code quality, system stability, and scalable data operations.",
    ],
    technologies: ["Python", "SQL"],
    type: "work",
  },
  {
    version: "v2.0.0",
    role: "Software Engineer",
    company: "Nrxen",
    period: "Feb 2024 - Oct 2026",
    location: "Kolkata, India",
    commitHash: "4f9e12a",
    description:
      "Leading feature development of scalable enterprise web applications, real-time tracking systems, and client delivery pipelines.",
    highlights: [
      "Digitized and automated daily housekeeping operations for Indian Railway Workshop, dramatically improving task accountability and audit visibility.",
      "Engineered real-time notification push pipelines keeping cross-department stakeholders instantly updated on task progress.",
      "Architected modular backend services using TypeScript, Node.js, GraphQL, and PostgreSQL for robust, type-safe API delivery.",
      "Built mobile-first task-tracking app enabling field staff to upload photo verification proofs with statuses and custom notes.",
      "Mentored junior developers and led a 3-engineer development pod across sprint cycles.",
    ],
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "GraphQL", "Docker"],
    type: "work",
  },
  {
    version: "v1.2.0",
    role: "SDE Intern",
    company: "Nrxen",
    period: "Aug 2023 - Jan 2024",
    location: "Kolkata, India",
    commitHash: "8b1c09d",
    description:
      "Built high-throughput backend services and real-time communication bridges for connected hardware and IoT sensors.",
    highlights: [
      "Optimized backend performance by integrating Redis caching, slashing API response latency significantly.",
      "Automated automated JSON-to-database ingestion pipelines, ensuring consistent database schemas and zero data drops.",
      "Implemented MQTT broker integration in Node.js for reliable bi-directional device communication.",
    ],
    technologies: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "MQTT"],
    type: "work",
  },
  {
    version: "v1.1.0",
    role: "Backend Developer Intern",
    company: "IELTS Proficiency",
    period: "Sep 2023 - Nov 2023",
    location: "Remote",
    commitHash: "a2d4e7f",
    description:
      "Developed core RESTful APIs handling student authentication, test evaluations, and automated notification services.",
    highlights: [
      "Designed and deployed RESTful endpoints in Node.js for user accounts, progress tracking, and platform data exchange.",
      "Implemented asynchronous email and messaging notification modules for student milestones.",
      "Utilized Sequelize ORM with index optimizations and Redis caching to handle peak traffic.",
    ],
    technologies: ["Node.js", "Express", "REST APIs", "Sequelize", "Redis"],
    type: "work",
  },
  {
    version: "v1.0.0",
    role: "B.Tech in Computer Science & Engineering",
    company: "Omdayal Group of Institutions",
    period: "2020 - 2024",
    location: "Howrah, West Bengal, India",
    commitHash: "1a0b3c5",
    description:
      "Solid foundations in computer algorithms, database architecture, distributed systems, and collaborative software design.",
    highlights: [
      "Graduated with Distinction (CGPA: 8.97 / 10).",
      "Won 2nd place in University Hackathon 2023 for full-stack prototype development.",
      "Served as President of Coding Club, organizing hackathons and technical seminars for 200+ students.",
    ],
    technologies: ["C++", "Python", "Data Structures", "Algorithms", "OOP", "DBMS"],
    type: "education",
  },
];

export const Experience: React.FC = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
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
          <Tag size={18} color="#58a6ff" />
          <Typography sx={{ fontSize: "1.1rem", fontWeight: 600, color: "#e6edf3" }}>
            Releases & Career Milestones
          </Typography>
        </Box>
        <Box
          sx={{
            fontSize: "0.75rem",
            color: "#848d97",
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          <GitCommit size={14} color="#3fb950" />
          <span>5 Releases Published</span>
        </Box>
      </Box>

      {/* Release Timeline Cards */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {releases.map((item) => (
          <Box
            key={item.version}
            sx={{
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "6px",
              overflow: "hidden",
              transition: "border-color 0.15s ease",
              "&:hover": {
                borderColor: "#8b949e",
              },
            }}
          >
            {/* Release Header Bar */}
            <Box
              sx={{
                p: { xs: 1.5, sm: 2 },
                backgroundColor: "#0d1117",
                borderBottom: "1px solid #30363d",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              {/* Version + Role */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, flexWrap: "wrap" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "#58a6ff",
                  }}
                >
                  <Tag size={15} />
                  <span>{item.version}</span>
                </Box>

                {item.isLatest && (
                  <Box
                    sx={{
                      backgroundColor: "rgba(46, 160, 67, 0.15)",
                      border: "1px solid #238636",
                      color: "#3fb950",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      px: 1,
                      py: 0.2,
                      borderRadius: "12px",
                    }}
                  >
                    Latest
                  </Box>
                )}

                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "#e6edf3",
                  }}
                >
                  {item.role} @ <span style={{ color: "#58a6ff" }}>{item.company}</span>
                </Typography>
              </Box>

              {/* Commit Hash + Date */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: "0.78rem", color: "#848d97" }}>
                <Tooltip title="Verified Career Commitment">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.4,
                      border: "1px solid #238636",
                      color: "#3fb950",
                      px: 0.8,
                      py: 0.2,
                      borderRadius: "4px",
                      fontSize: "0.7rem",
                      fontWeight: 500,
                    }}
                  >
                    <Check size={11} />
                    <span>Verified</span>
                  </Box>
                </Tooltip>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <GitCommit size={13} color="#848d97" />
                  <code style={{ color: "#58a6ff" }}>{item.commitHash}</code>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Calendar size={13} color="#848d97" />
                  <span>{item.period}</span>
                </Box>
              </Box>
            </Box>

            {/* Release Body / Changelog */}
            <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, color: "#848d97", fontSize: "0.8rem" }}>
                <Building size={14} />
                <span>{item.company}</span>
                <span>·</span>
                <MapPin size={14} />
                <span>{item.location}</span>
              </Box>

              <Typography
                sx={{
                  fontSize: "0.875rem",
                  color: "#e6edf3",
                  lineHeight: 1.5,
                  mb: 2,
                }}
              >
                {item.description}
              </Typography>

              {/* Pull-request style Changelog list */}
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#848d97",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  mb: 1,
                }}
              >
                Key Merged Features & Contributions:
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8, mb: 2.5 }}>
                {item.highlights.map((h, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      fontSize: "0.825rem",
                      lineHeight: 1.5,
                      color: "#c9d1d9",
                    }}
                  >
                    <GitPullRequest
                      size={14}
                      color="#a371f7"
                      style={{ flexShrink: 0, marginTop: "3px" }}
                    />
                    <span>{h}</span>
                  </Box>
                ))}
              </Box>

              {/* Technologies labels */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                {item.technologies.map((tech, i) => (
                  <Box
                    key={i}
                    sx={{
                      fontSize: "0.72rem",
                      border: "1px solid #30363d",
                      backgroundColor: "#0d1117",
                      color: "#848d97",
                      px: 1,
                      py: 0.3,
                      borderRadius: "12px",
                      fontWeight: 500,
                    }}
                  >
                    {tech}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Experience;
