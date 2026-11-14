import React, { useState } from "react";
import {
  Box,
  Typography,
  Tooltip,
} from "@mui/material";
import {
  BookOpen,
  Copy,
  Check,
  Terminal,
} from "lucide-react";

export const ReadmeWidget: React.FC = () => {
  const [viewMode, setViewMode] = useState<"preview" | "raw">("preview");
  const [copiedRaw, setCopiedRaw] = useState(false);

  const rawMarkdown = `### Hi there, I'm Subham Agarwal 👋

\`\`\`json
{
  "name": "Subham Agarwal",
  "role": "Full Stack Software Engineer",
  "role_focus": "Enterprise Web & Cloud",
  "location": "Kolkata, WB, India",
  "experience": "2+ Years",
  "languages": ["TypeScript", "JavaScript", "Python", "SQL (PostgreSQL / MySQL)"],
  "core_stack": ["React", "TypeScript", "Python", "SQL", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  "status": "Available for Full-Time Software Engineering Roles"
}
\`\`\`

- 🔭 Currently building scalable enterprise web applications & RAG-grounded AI tools
- ⚡ Deep focus on clean code, performance bottlenecks & business value
- 🌱 Exploring distributed systems, vector embeddings & event-driven microservices
- 📫 Reach me at: subhamagarwal400@gmail.com
- 💼 LinkedIn: linkedin.com/in/subham-agarwal-7553651a1`;

  const handleCopyRaw = () => {
    navigator.clipboard.writeText(rawMarkdown);
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "6px",
        overflow: "hidden",
      }}
    >
      {/* README Header Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1.2,
          backgroundColor: "#0d1117",
          borderBottom: "1px solid #30363d",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <BookOpen size={16} color="#848d97" />
          <Typography
            sx={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "#e6edf3",
              fontFamily: "var(--font-mono)",
            }}
          >
            2510subham / README.md
          </Typography>
        </Box>

        {/* View Toggle */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              display: "flex",
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "6px",
              p: "2px",
            }}
          >
            <button
              onClick={() => setViewMode("preview")}
              style={{
                background: viewMode === "preview" ? "#21262d" : "transparent",
                color: viewMode === "preview" ? "#f0f6fc" : "#848d97",
                border: "none",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Preview
            </button>
            <button
              onClick={() => setViewMode("raw")}
              style={{
                background: viewMode === "raw" ? "#21262d" : "transparent",
                color: viewMode === "raw" ? "#f0f6fc" : "#848d97",
                border: "none",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Raw
            </button>
          </Box>

          {viewMode === "raw" && (
            <Tooltip title={copiedRaw ? "Copied!" : "Copy markdown"}>
              <button
                onClick={handleCopyRaw}
                className="gh-btn"
                style={{ padding: "3px 8px", fontSize: "11px" }}
              >
                {copiedRaw ? <Check size={12} color="#3fb950" /> : <Copy size={12} />}
              </button>
            </Tooltip>
          )}
        </Box>
      </Box>

      {/* Content Area */}
      {viewMode === "preview" ? (
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          {/* Greeting */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Typography
              variant="h3"
              sx={{
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "#e6edf3",
              }}
            >
              Hi there, I'm Subham Agarwal 👋
            </Typography>
          </Box>

          {/* Terminal Box */}
          <Box
            sx={{
              backgroundColor: "#0d1117",
              border: "1px solid #30363d",
              borderRadius: "6px",
              p: 2,
              mb: 3,
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              lineHeight: 1.6,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, color: "#848d97" }}>
              <Terminal size={14} />
              <span>bash - 80x24</span>
            </Box>
            <Box sx={{ color: "#7ee787" }}>
              <span style={{ color: "#79c0ff" }}>subham@dev</span>:
              <span style={{ color: "#d2a8ff" }}>~</span>$ whoami
            </Box>
            <Box sx={{ color: "#e6edf3", pl: 1 }}>
              &gt; Subham Agarwal — Full Stack Engineer (2+ years)
            </Box>
            <Box sx={{ color: "#848d97", pl: 1, fontSize: "0.78rem" }}>
              &gt; Core Languages: TypeScript, Python, SQL, JavaScript
            </Box>
            <Box sx={{ color: "#7ee787", mt: 1 }}>
              <span style={{ color: "#79c0ff" }}>subham@dev</span>:
              <span style={{ color: "#d2a8ff" }}>~</span>$ cat mission.txt
            </Box>
            <Box sx={{ color: "#8b949e", pl: 1 }}>
              &gt; Building production software that scales cleanly, loads instantly, and delivers real business ROI.
            </Box>
          </Box>

          {/* Bullet Highlights */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.2,
              fontSize: "0.875rem",
              color: "#e6edf3",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Box component="span" sx={{ color: "#58a6ff", mt: "2px" }}>🔭</Box>
              <Typography sx={{ fontSize: "0.875rem", color: "#e6edf3" }}>
                <strong>Currently working on:</strong> Production-grade RAG architectures with <strong>Chatlytic AI</strong> and full-stack enterprise web applications.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Box component="span" sx={{ color: "#3fb950", mt: "2px" }}>🌱</Box>
              <Typography sx={{ fontSize: "0.875rem", color: "#e6edf3" }}>
                <strong>Engineering focus:</strong> Microservices, Redis distributed caching, GraphQL modular schemas, and containerized Docker deployments.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Box component="span" sx={{ color: "#d29922", mt: "2px" }}>💬</Box>
              <Typography sx={{ fontSize: "0.875rem", color: "#e6edf3" }}>
                <strong>Ask me about:</strong> Python scripts & automation, SQL query optimization & relational schema design (PostgreSQL/MySQL), React state management, and Node.js async pipelines.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Box component="span" sx={{ color: "#a371f7", mt: "2px" }}>⚡</Box>
              <Typography sx={{ fontSize: "0.875rem", color: "#e6edf3" }}>
                <strong>Impact mindset:</strong> Digitized railway housekeeping operations saving hundreds of manual hours; led developer pods to on-time product launches.
              </Typography>
            </Box>
          </Box>
        </Box>
      ) : (
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 2.5,
            backgroundColor: "#0d1117",
            color: "#e6edf3",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            overflowX: "auto",
            lineHeight: 1.5,
          }}
        >
          {rawMarkdown}
        </Box>
      )}
    </Box>
  );
};

export default ReadmeWidget;
