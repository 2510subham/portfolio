import React, { useState } from "react";
import {
  Box,
  Typography,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  MapPin,
  Building,
  Mail,
  Linkedin,
  Github,
  Code,
  Download,
  Check,
  Copy,
  Users,
  Star,
} from "lucide-react";

interface GitHubProfileSidebarProps {
  onContactClick: () => void;
}

export const GitHubProfileSidebar: React.FC<GitHubProfileSidebarProps> = ({
  onContactClick,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = "subhamagarwal400@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
      }}
    >
      {/* Avatar + Status */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          alignItems: { xs: "center", md: "flex-start" },
          gap: { xs: 2.5, md: 2 },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <Box
            component="img"
            src="/new_photo.jpeg"
            alt="Subham Agarwal"
            sx={{
              width: { xs: 80, sm: 110, md: 240 },
              height: { xs: 80, sm: 110, md: 240 },
              borderRadius: "50%",
              border: "1px solid #30363d",
              boxShadow: "0 0 0 1px #0d1117",
              objectFit: "cover",
              display: "block",
            }}
          />
          {/* Status Badge attached to Avatar bottom-right */}
          <Tooltip title="SDE 1 @ Cozeva" arrow>
            <Box
              sx={{
                position: "absolute",
                bottom: { xs: 0, md: 12 },
                right: { xs: 0, md: 12 },
                backgroundColor: "#161b22",
                border: "1px solid #30363d",
                borderRadius: "50%",
                width: { xs: 26, md: 34 },
                height: { xs: 26, md: 34 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: { xs: "0.85rem", md: "1.05rem" },
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
                "&:hover": {
                  transform: "scale(1.1)",
                  borderColor: "#58a6ff",
                },
                transition: "transform 0.15s ease",
              }}
            >
              🎯
            </Box>
          </Tooltip>
        </Box>

        {/* Name & Handle */}
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "1.35rem", md: "1.65rem" },
              fontWeight: 600,
              color: "#e6edf3",
              lineHeight: 1.25,
            }}
          >
            Subham Agarwal
          </Typography>
          <Typography
            component="p"
            sx={{
              fontSize: "0.85rem",
              color: "#58a6ff",
              fontWeight: 500,
              mt: 0.3,
            }}
          >
            SDE 1 · Full Stack
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mt: 0.3,
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "0.95rem", md: "1.1rem" },
                color: "#848d97",
                fontWeight: 300,
              }}
            >
              2510subham
            </Typography>
            <Typography
              component="span"
              sx={{
                color: "#6e7681",
                fontSize: "0.8rem",
              }}
            >
              · he/him
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Bio */}
      <Typography
        sx={{
          color: "#e6edf3",
          fontSize: "0.875rem",
          lineHeight: 1.5,
          fontWeight: 400,
        }}
      >
        SDE 1 @ Cozeva. Developing high-performance data systems, distributed APIs & backend solutions with Python, SQL, TypeScript, React, and Node.js.
      </Typography>

      {/* Action Buttons */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <button
          onClick={onContactClick}
          className="gh-btn gh-btn-primary"
          style={{ width: "100%", padding: "7px 12px", fontSize: "14px" }}
        >
          <Mail size={15} />
          <span>Get in Touch / Hire Me</span>
        </button>

        <a
          href="https://drive.google.com/file/d/1Weqxz8CHCivilnN6XheT8cyV872Di95n/view"
          target="_blank"
          rel="noopener noreferrer"
          className="gh-btn"
          style={{ width: "100%", padding: "7px 12px", fontSize: "14px" }}
        >
          <Download size={15} />
          <span>Download Resume / CV</span>
        </a>
      </Box>

      {/* Follower / Stars Stats */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          fontSize: "0.8125rem",
          color: "#848d97",
          pt: 0.5,
          borderBottom: "1px solid #21262d",
          pb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
          <Users size={15} color="#848d97" />
          <strong style={{ color: "#e6edf3" }}>28</strong> followers · <strong style={{ color: "#e6edf3" }}>42</strong> following
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
          <Star size={15} color="#848d97" />
          <strong style={{ color: "#e6edf3" }}>120+</strong> stars
        </Box>
      </Box>

      {/* Contact & Meta Details */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1.2,
          fontSize: "0.84rem",
          color: "#e6edf3",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Building size={16} color="#848d97" />
          <span>
            SDE 1 at <strong style={{ color: "#e6edf3" }}>Cozeva</strong>
          </span>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <MapPin size={16} color="#848d97" />
          <span>Kolkata, WB, India</span>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Mail size={16} color="#848d97" />
          <span
            style={{
              color: "#58a6ff",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {email}
          </span>
          <Tooltip title={copiedEmail ? "Copied!" : "Copy email address"}>
            <button
              onClick={handleCopyEmail}
              style={{
                background: "transparent",
                border: "none",
                color: copiedEmail ? "#3fb950" : "#848d97",
                cursor: "pointer",
                padding: "2px",
                display: "inline-flex",
                alignItems: "center",
              }}
              aria-label="Copy email"
            >
              {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </Tooltip>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Linkedin size={16} color="#848d97" />
          <a
            href="https://www.linkedin.com/in/subham-agarwal-7553651a1/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#58a6ff" }}
          >
            linkedin/in/subham-agarwal
          </a>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Code size={16} color="#848d97" />
          <a
            href="https://leetcode.com/u/AgrwalSubham/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#58a6ff" }}
          >
            leetcode.com/u/AgrwalSubham
          </a>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Github size={16} color="#848d97" />
          <a
            href="https://github.com/2510subham"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#58a6ff" }}
          >
            github.com/2510subham
          </a>
        </Box>
      </Box>

      {/* Languages & Core Stack */}
      <Box
        sx={{
          pt: 2,
          borderTop: "1px solid #21262d",
        }}
      >
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#e6edf3",
            mb: 1.2,
          }}
        >
          Languages & Stack
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
          {[
            { name: "TypeScript", color: "#3178c6" },
            { name: "Python", color: "#3572A5" },
            { name: "SQL", color: "#e38c00" },
            { name: "JavaScript", color: "#f1e05a" },
            { name: "React", color: "#58a6ff" },
            { name: "Node.js", color: "#3fb950" },
            { name: "PostgreSQL", color: "#336791" },
          ].map((item) => (
            <Box
              key={item.name}
              sx={{
                fontSize: "0.74rem",
                color: "#e6edf3",
                backgroundColor: "#161b22",
                border: "1px solid #30363d",
                borderRadius: "16px",
                px: 1.1,
                py: 0.35,
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: 0.6,
                transition: "border-color 0.15s ease",
                "&:hover": { borderColor: "#58a6ff" },
              }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                }}
              />
              <span>{item.name}</span>
            </Box>
          ))}
        </Box>
      </Box>

      {/* GitHub Achievements Badges */}
      <Box
        sx={{
          pt: 2,
          borderTop: "1px solid #21262d",
        }}
      >
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#e6edf3",
            mb: 1.5,
          }}
        >
          Achievements
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Tooltip title="Pull Shark: Co-authored and merged high-impact pull requests">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid #30363d",
                backgroundColor: "#161b22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                cursor: "pointer",
                "&:hover": { borderColor: "#58a6ff", transform: "scale(1.05)" },
                transition: "all 0.15s",
              }}
            >
              🦈
            </Box>
          </Tooltip>

          <Tooltip title="Quickdraw: Closed issues and shipped releases swiftly">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid #30363d",
                backgroundColor: "#161b22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                cursor: "pointer",
                "&:hover": { borderColor: "#d29922", transform: "scale(1.05)" },
                transition: "all 0.15s",
              }}
            >
              ⚡
            </Box>
          </Tooltip>

          <Tooltip title="Arctic Code Vault: Open-source repository contributor">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid #30363d",
                backgroundColor: "#161b22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                cursor: "pointer",
                "&:hover": { borderColor: "#3fb950", transform: "scale(1.05)" },
                transition: "all 0.15s",
              }}
            >
              🌌
            </Box>
          </Tooltip>

          <Tooltip title="Hackathon Runner-Up: Omdayal Techfest 2023">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid #30363d",
                backgroundColor: "#161b22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                cursor: "pointer",
                "&:hover": { borderColor: "#f0883e", transform: "scale(1.05)" },
                transition: "all 0.15s",
              }}
            >
              🏆
            </Box>
          </Tooltip>
        </Box>
      </Box>

      {/* Organizations / Education */}
      <Box
        sx={{
          pt: 2,
          borderTop: "1px solid #21262d",
        }}
      >
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#e6edf3",
            mb: 1.2,
          }}
        >
          Affiliations
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Tooltip title="Omdayal Group (B.Tech Computer Science, 8.97 CGPA)">
            <Box
              sx={{
                border: "1px solid #30363d",
                borderRadius: "6px",
                px: 1.2,
                py: 0.6,
                backgroundColor: "#161b22",
                fontSize: "0.78rem",
                color: "#e6edf3",
                fontWeight: 500,
              }}
            >
              🎓 Omdayal CS
            </Box>
          </Tooltip>
        </Box>
      </Box>

      {/* Toast Feedback */}
      <Snackbar
        open={copiedEmail}
        autoHideDuration={2500}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert severity="success" sx={{ bgcolor: "#238636", color: "#fff" }}>
          Email address copied to clipboard!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default GitHubProfileSidebar;
