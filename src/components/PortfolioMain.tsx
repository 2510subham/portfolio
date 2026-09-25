import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
} from "@mui/material";
import {
  BookOpen,
  FolderGit2,
  Tag,
  Package,
  MessageSquare,
} from "lucide-react";
import GitHubHeader from "./GitHubHeader";
import GitHubProfileSidebar from "./GitHubProfileSidebar";
import ReadmeWidget from "./ReadmeWidget";
import ContributionGraph from "./ContributionGraph";
import Projects from "./Projects";
import Experience from "./Experience";
import Skills from "./Skills";
import Contact from "./Contact";

export const PortfolioMain: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [repoCount, setRepoCount] = useState<number>(26);

  // Sync hash if present
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (["overview", "projects", "experience", "skills", "contact"].includes(hash)) {
        setActiveTab(hash);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <BookOpen size={16} /> },
    {
      id: "projects",
      label: "Repositories",
      icon: <FolderGit2 size={16} />,
      count: String(repoCount),
    },
    {
      id: "experience",
      label: "Releases",
      icon: <Tag size={16} />,
      count: "4",
    },
    {
      id: "skills",
      label: "Tech Stack",
      icon: <Package size={16} />,
    },
    {
      id: "contact",
      label: "Discussions",
      icon: <MessageSquare size={16} />,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#0d1117", color: "#e6edf3" }}>
      {/* GitHub Global Header */}
      <GitHubHeader
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenSearch={() => handleTabChange("projects")}
      />

      {/* GitHub Profile Navigation Bar (Tabs) */}
      <Box
        sx={{
          borderBottom: "1px solid #21262d",
          backgroundColor: "#010409",
          position: "sticky",
          top: 57,
          zIndex: 1050,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 2 },
              overflowX: "auto",
              py: 0.5,
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Box
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    py: 1.5,
                    px: 1.5,
                    borderBottom: isActive ? "2px solid #f78166" : "2px solid transparent",
                    color: isActive ? "#f0f6fc" : "#848d97",
                    fontWeight: isActive ? 600 : 400,
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "all 0.15s ease",
                    "&:hover": {
                      color: "#f0f6fc",
                    },
                  }}
                >
                  <Box sx={{ color: isActive ? "#f0f6fc" : "#848d97" }}>
                    {tab.icon}
                  </Box>
                  <span>{tab.label}</span>
                  {tab.count && (
                    <Box
                      component="span"
                      sx={{
                        backgroundColor: isActive ? "#30363d" : "#21262d",
                        color: isActive ? "#f0f6fc" : "#848d97",
                        fontSize: "0.75rem",
                        px: "6px",
                        py: "1px",
                        borderRadius: "10px",
                        fontWeight: 500,
                      }}
                    >
                      {tab.count}
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* Main Content Layout: Left Sidebar + Right Tab Panels */}
      <Container
        maxWidth="xl"
        sx={{
          px: { xs: 2, md: 4 },
          py: 4,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "270px 1fr",
              lg: "296px 1fr",
            },
            gap: { xs: 4, md: 4, lg: 5 },
            alignItems: "start",
          }}
        >
          {/* Left Column: Authentic Profile Sidebar */}
          <Box
            component="aside"
            sx={{
              position: { md: "sticky" },
              top: 120,
            }}
          >
            <GitHubProfileSidebar onContactClick={() => handleTabChange("contact")} />
          </Box>

          {/* Right Column: Tab View Panels */}
          <Box component="main" sx={{ minWidth: 0 }}>
            {activeTab === "overview" && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {/* Profile README widget */}
                <ReadmeWidget />

                {/* Pinned Repositories */}
                <Projects
                  onRepoCountChange={setRepoCount}
                  onViewAllClick={() => handleTabChange("projects")}
                />

                {/* 52-week Contribution Heatmap */}
                <ContributionGraph />
              </Box>
            )}

            {activeTab === "projects" && (
              <Box>
                <Projects showAllRepositoriesView={true} onRepoCountChange={setRepoCount} />
              </Box>
            )}

            {activeTab === "experience" && (
              <Box>
                <Experience />
              </Box>
            )}

            {activeTab === "skills" && (
              <Box>
                <Skills />
              </Box>
            )}

            {activeTab === "contact" && (
              <Box>
                <Contact />
              </Box>
            )}
          </Box>
        </Box>
      </Container>

      {/* GitHub Primer Clean Footer */}
      <Box
        component="footer"
        sx={{
          mt: 8,
          py: 4,
          borderTop: "1px solid #21262d",
          fontSize: "0.75rem",
          color: "#848d97",
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <a
                href="https://github.com/2510subham"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#6e7681" }}
              >
                <svg
                  height="24"
                  viewBox="0 0 16 16"
                  version="1.1"
                  width="24"
                  fill="currentColor"
                >
                  <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
                </svg>
              </a>
              <span>© {new Date().getFullYear()} Subham Agarwal. Built with GitHub Primer aesthetics.</span>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: "center",
              }}
            >
              <a href="https://github.com/2510subham" target="_blank" rel="noopener noreferrer" style={{ color: "#58a6ff" }}>
                GitHub Profile
              </a>
              <a href="https://www.linkedin.com/in/subham-agarwal-7553651a1/" target="_blank" rel="noopener noreferrer" style={{ color: "#58a6ff" }}>
                LinkedIn
              </a>
              <a href="https://leetcode.com/u/AgrwalSubham25102001/" target="_blank" rel="noopener noreferrer" style={{ color: "#58a6ff" }}>
                LeetCode
              </a>
              <a href="mailto:subhamagarwal400@gmail.com" style={{ color: "#58a6ff" }}>
                Email
              </a>
              <Box
                component="span"
                onClick={() => handleTabChange("contact")}
                sx={{ color: "#58a6ff", cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
              >
                Hire Me
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default PortfolioMain;
