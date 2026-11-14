import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Search,
  Bell,
  Plus,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

interface GitHubHeaderProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onOpenSearch?: () => void;
}

export const GitHubHeader: React.FC<GitHubHeaderProps> = ({
  activeTab,
  onTabChange,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: "overview", label: "Overview" },
    { id: "projects", label: "Repositories" },
    { id: "experience", label: "Releases & Career" },
    { id: "skills", label: "Tech Stack" },
    { id: "contact", label: "Contact & Issues" },
  ];

  return (
    <Box
      component="header"
      sx={{
        backgroundColor: "#010409",
        borderBottom: "1px solid #21262d",
        position: "sticky",
        top: 0,
        zIndex: 1100,
        px: { xs: 2, md: 4 },
        py: 1.5,
      }}
    >
      <Box
        sx={{
          maxWidth: 1380,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Left: Mobile hamburger + GitHub Logo + Breadcrumbs */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <IconButton
            size="small"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            sx={{
              display: { xs: "inline-flex", md: "none" },
              color: "#848d97",
              p: 0.5,
              border: "1px solid #30363d",
              borderRadius: "6px",
            }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </IconButton>

          {/* GitHub Octocat SVG */}
          <a
            href="https://github.com/2510subham"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            style={{ display: "flex", alignItems: "center", color: "#f0f6fc" }}
          >
            <svg
              height="32"
              aria-hidden="true"
              viewBox="0 0 16 16"
              version="1.1"
              width="32"
              fill="currentColor"
            >
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
          </a>

          {/* User / Repo Breadcrumb */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
          >
            <Box
              component="span"
              onClick={() => onTabChange("overview")}
              sx={{
                color: "#58a6ff",
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              2510subham
            </Box>
            <Typography component="span" sx={{ color: "#6e7681", fontSize: "0.875rem" }}>
              /
            </Typography>
            <Box
              component="span"
              sx={{
                color: "#e6edf3",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              portfolio
            </Box>
            <Box
              sx={{
                border: "1px solid #30363d",
                color: "#848d97",
                fontSize: "0.7rem",
                px: "7px",
                py: "1px",
                borderRadius: "20px",
                fontWeight: 500,
                display: { xs: "none", sm: "inline-block" },
              }}
            >
              Public
            </Box>
          </Box>
        </Box>

        {/* Center/Right: Search + Status + Action buttons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {/* GitHub Search Simulation */}
          <Box
            onClick={onOpenSearch}
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "6px",
              px: 1.5,
              py: 0.5,
              cursor: "pointer",
              transition: "border-color 0.15s",
              "&:hover": { borderColor: "#848d97" },
              minWidth: 260,
            }}
          >
            <Search size={14} color="#848d97" />
            <Typography sx={{ color: "#6e7681", fontSize: "0.8rem", flexGrow: 1 }}>
              Type <Box component="span" sx={{ color: "#848d97" }}>/</Box> to search projects...
            </Typography>
            <Box
              sx={{
                border: "1px solid #30363d",
                borderRadius: "4px",
                px: 0.6,
                py: 0.1,
                fontSize: "0.68rem",
                color: "#848d97",
                backgroundColor: "#0d1117",
              }}
            >
              /
            </Box>
          </Box>

          {/* Open to Work Chip */}
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              gap: 0.8,
              border: "1px solid #238636",
              backgroundColor: "rgba(46, 160, 67, 0.12)",
              color: "#3fb950",
              px: 1.2,
              py: 0.4,
              borderRadius: "20px",
              fontSize: "0.72rem",
              fontWeight: 600,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "#3fb950",
                boxShadow: "0 0 8px #3fb950",
              }}
            />
            Available for Hire
          </Box>

          {/* Quick Notification Bell */}
          <Tooltip title="1 new message: Looking for full-time roles!">
            <IconButton
              size="small"
              onClick={() => onTabChange("contact")}
              sx={{
                color: "#848d97",
                border: "1px solid #30363d",
                borderRadius: "6px",
                p: 0.7,
                backgroundColor: "#161b22",
                "&:hover": { color: "#e6edf3", borderColor: "#848d97" },
                position: "relative",
              }}
            >
              <Bell size={16} />
              <Box
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: "#58a6ff",
                }}
              />
            </IconButton>
          </Tooltip>

          {/* Hire Me / Get in touch button */}
          <Box
            component="button"
            onClick={() => onTabChange("contact")}
            className="gh-btn gh-btn-primary"
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              fontSize: "0.78rem",
              py: "5px",
              px: "11px",
              cursor: "pointer",
            }}
          >
            <Plus size={14} />
            <span>Hire Me</span>
          </Box>

          {/* GitHub Profile Avatar in Header */}
          <Box
            component="img"
            src="/new_photo.jpeg"
            alt="Subham Agarwal"
            onClick={() => onTabChange("overview")}
            sx={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "1px solid #30363d",
              cursor: "pointer",
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            pt: 2,
            pb: 1,
            borderTop: "1px solid #21262d",
            mt: 1.5,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            {navLinks.map((item) => (
              <Box
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: "6px",
                  fontSize: "0.875rem",
                  fontWeight: activeTab === item.id ? 600 : 400,
                  color: activeTab === item.id ? "#58a6ff" : "#e6edf3",
                  backgroundColor:
                    activeTab === item.id ? "#161b22" : "transparent",
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#161b22" },
                }}
              >
                {item.label}
              </Box>
            ))}

            <Box sx={{ pt: 1, px: 2, display: "flex", gap: 1 }}>
              <a
                href="https://drive.google.com/file/d/1Weqxz8CHCivilnN6XheT8cyV872Di95n/view"
                target="_blank"
                rel="noopener noreferrer"
                className="gh-btn"
                style={{ flex: 1, textAlign: "center", justifyContent: "center" }}
              >
                Download CV <ExternalLink size={13} />
              </a>
              <button
                onClick={() => {
                  onTabChange("contact");
                  setMobileMenuOpen(false);
                }}
                className="gh-btn gh-btn-primary"
                style={{ flex: 1 }}
              >
                Hire Me
              </button>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default GitHubHeader;
