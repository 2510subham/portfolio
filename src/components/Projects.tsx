import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Box,
  Typography,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import {
  FolderGit2,
  Star,
  GitFork,
  ExternalLink,
  Github,
  Search,
  Eye,
  X,
  RefreshCw,
  Globe,
  Tag,
  ArrowUpDown,
  Filter,
} from "lucide-react";

export interface ProjectData {
  id: string;
  name: string;
  repoName: string;
  description: string;
  image: string;
  primaryLanguage: string;
  languageColor: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  stars: number;
  forks: number;
  category: "all" | "fullstack" | "frontend" | "ai";
  pinned: boolean;
  updatedAt: string;
  updatedTimestamp: number;
  isFork?: boolean;
  topics?: string[];
  isCurated?: boolean;
}

interface GitHubRawRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  topics?: string[];
  updated_at: string;
  pushed_at?: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  Vue: "#41b883",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Other: "#8b949e",
};

// Curated project enrichments (indexed by lowercase repo name)
const CURATED_ENRICHMENTS: Record<string, Partial<ProjectData>> = {
  "chatlytic-ai": {
    name: "Chatlytic AI",
    repoName: "Chatlytic-AI",
    description:
      "Enterprise-ready RAG assistant that grounds every response in custom document knowledge bases, reducing hallucinations and improving answer trust.",
    image: "/chatlytic.png",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB Vector Store", "Embeddings & RAG"],
    liveUrl: "https://chatlytic.online",
    githubUrl: "https://github.com/2510subham/Chatlytic-AI",
    category: "ai",
    pinned: true,
  },
  "reactube": {
    name: "Reactube",
    repoName: "Reactube",
    description:
      "A YouTube-inspired streaming web application built for speed and clean UX, featuring responsive video discovery, semantic search, and smooth playback.",
    image: "/reactube.png",
    technologies: ["React", "TypeScript", "Material-UI", "REST APIs", "Vite"],
    liveUrl: "https://bejewelled-bublanina-466589.netlify.app/",
    githubUrl: "https://github.com/2510subham/Reactube",
    category: "frontend",
    pinned: true,
  },
  "tour-booking": {
    name: "Tour Management Platform",
    repoName: "Tour-Booking",
    description:
      "End-to-end travel booking platform with tour package discovery, itinerary scheduling, and checkout flow backed by a robust Node.js & MongoDB API layer.",
    image: "/tour.png",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
    liveUrl: "https://nimble-taiyaki-c79aa7.netlify.app",
    githubUrl: "https://github.com/2510subham/Tour-Booking",
    category: "fullstack",
    pinned: true,
  },
  "tour-fullstack": {
    name: "Tour Management Platform",
    repoName: "Tour-fullStack",
    description:
      "End-to-end travel booking platform with tour package discovery, itinerary scheduling, and checkout flow backed by a robust Node.js & MongoDB API layer.",
    image: "/tour.png",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
    liveUrl: "https://nimble-taiyaki-c79aa7.netlify.app",
    githubUrl: "https://github.com/2510subham/Tour-fullStack",
    category: "fullstack",
    pinned: true,
  },
  "job-site": {
    name: "Job Portal & Career Platform",
    repoName: "job-site",
    description:
      "Modern career and job discovery portal built with Next.js & TypeScript, featuring applicant workflows, job tracking, and clean UI.",
    image: "/screenshot.jpg",
    technologies: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS"],
    liveUrl: "https://job-site-eight-phi.vercel.app",
    githubUrl: "https://github.com/2510subham/job-site",
    category: "fullstack",
    pinned: true,
  },
  "portfolio": {
    name: "GitHub-Inspired Developer Portfolio",
    repoName: "portfolio",
    description:
      "Modern, fast, authentic developer portfolio designed around GitHub's Primer design system with live repositories, contribution heatmap, and release badges.",
    image: "/screenshot.jpg",
    technologies: ["React 19", "TypeScript", "Vite", "Material-UI", "GitHub Primer"],
    liveUrl: "https://subhamagarwal.in",
    githubUrl: "https://github.com/2510subham/portfolio",
    category: "frontend",
    pinned: true,
  },
  "chat_app": {
    name: "Realtime Mobile Chat App",
    repoName: "chat_app",
    description:
      "Cross-platform mobile messaging app developed with React Native and Expo, featuring real-time messaging, channels, and mobile push notifications.",
    image: "/chatlytic.png",
    technologies: ["React Native", "Expo", "TypeScript", "WebSockets"],
    liveUrl: "https://github.com/2510subham/chat_app",
    githubUrl: "https://github.com/2510subham/chat_app",
    category: "frontend",
    pinned: true,
  },
  "image-gallery": {
    name: "Full-Stack Image Gallery",
    repoName: "image-gallery",
    description:
      "A simple and elegant full-stack application for uploading, managing, and browsing images in a responsive gallery grid with cloud storage and deletion controls.",
    technologies: ["React", "Node.js", "Express", "Multer"],
    category: "fullstack",
  },
  "influxdb-with-mqtt": {
    name: "Realtime Telemetry & IoT Microservice",
    repoName: "influxdb-with-Mqtt",
    description:
      "High-throughput real-time message broker and telemetry collector using MQTT, InfluxDB time-series database, and Node.js for connected IoT devices.",
    technologies: ["Node.js", "MQTT", "InfluxDB", "Docker"],
    category: "fullstack",
  },
  "python-projects": {
    name: "Python Automation & Scripts",
    repoName: "Python-Projects",
    description:
      "Comprehensive repository of Python projects, automated scripts, algorithmic solutions, and utility tools.",
    technologies: ["Python", "Automation", "Scripts", "APIs"],
    category: "all",
  },
  "blog-website": {
    name: "Compose Full-Stack Blog",
    repoName: "Blog-Website",
    description:
      "Full-stack blogging platform where users can compose, publish, and interact with articles using an Express and Node.js backend.",
    technologies: ["JavaScript", "Node.js", "Express", "REST APIs"],
    category: "fullstack",
  },
};

// Initial base showcase projects (displayed before or if API is unreachable)
const initialProjects: ProjectData[] = [
  {
    id: "chatlytic",
    name: "Chatlytic AI",
    repoName: "Chatlytic-AI",
    description:
      "Enterprise-ready RAG assistant that grounds every response in custom document knowledge bases, reducing hallucinations and improving answer trust.",
    image: "/chatlytic.png",
    primaryLanguage: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB Vector Store", "Embeddings & RAG"],
    liveUrl: "https://chatlytic.online",
    githubUrl: "https://github.com/2510subham/Chatlytic-AI",
    stars: 38,
    forks: 9,
    category: "ai",
    pinned: true,
    updatedAt: "2 days ago",
    updatedTimestamp: Date.now() - 2 * 86400000,
    isCurated: true,
  },
  {
    id: "reactube",
    name: "Reactube",
    repoName: "Reactube",
    description:
      "A YouTube-inspired streaming web application built for speed and clean UX, featuring responsive video discovery, semantic search, and smooth playback.",
    image: "/reactube.png",
    primaryLanguage: "JavaScript",
    languageColor: "#f1e05a",
    technologies: ["React", "TypeScript", "Material-UI", "REST APIs", "Vite"],
    liveUrl: "https://bejewelled-bublanina-466589.netlify.app/",
    githubUrl: "https://github.com/2510subham/Reactube",
    stars: 45,
    forks: 14,
    category: "frontend",
    pinned: true,
    updatedAt: "1 week ago",
    updatedTimestamp: Date.now() - 7 * 86400000,
    isCurated: true,
  },
  {
    id: "tour",
    name: "Tour Management Platform",
    repoName: "Tour-Booking",
    description:
      "End-to-end travel booking platform with tour package discovery, itinerary scheduling, and checkout flow backed by a robust Node.js & MongoDB API layer.",
    image: "/tour.png",
    primaryLanguage: "JavaScript",
    languageColor: "#f1e05a",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
    liveUrl: "https://nimble-taiyaki-c79aa7.netlify.app",
    githubUrl: "https://github.com/2510subham/Tour-Booking",
    stars: 27,
    forks: 6,
    category: "fullstack",
    pinned: true,
    updatedAt: "3 weeks ago",
    updatedTimestamp: Date.now() - 21 * 86400000,
    isCurated: true,
  },
  {
    id: "job-site",
    name: "Job Portal & Career Platform",
    repoName: "job-site",
    description:
      "Modern career and job discovery portal built with Next.js & TypeScript, featuring applicant workflows, job tracking, and clean UI.",
    image: "/screenshot.jpg",
    primaryLanguage: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS"],
    liveUrl: "https://job-site-eight-phi.vercel.app",
    githubUrl: "https://github.com/2510subham/job-site",
    stars: 12,
    forks: 2,
    category: "fullstack",
    pinned: true,
    updatedAt: "Last month",
    updatedTimestamp: Date.now() - 30 * 86400000,
    isCurated: true,
  },
  {
    id: "portfolio-gh",
    name: "GitHub-Inspired Developer Portfolio",
    repoName: "portfolio",
    description:
      "Modern, fast, authentic developer portfolio designed around GitHub's Primer design system with live repositories, contribution heatmap, and release badges.",
    image: "/screenshot.jpg",
    primaryLanguage: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["React 19", "TypeScript", "Vite", "Material-UI", "GitHub Primer"],
    liveUrl: "https://subhamagarwal.in",
    githubUrl: "https://github.com/2510subham/portfolio",
    stars: 18,
    forks: 5,
    category: "frontend",
    pinned: true,
    updatedAt: "Just now",
    updatedTimestamp: Date.now(),
    isCurated: true,
  },
  {
    id: "chat-app",
    name: "Realtime Mobile Chat App",
    repoName: "chat_app",
    description:
      "Cross-platform mobile messaging app developed with React Native and Expo, featuring real-time messaging, channels, and mobile push notifications.",
    image: "/chatlytic.png",
    primaryLanguage: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["React Native", "Expo", "TypeScript", "WebSockets"],
    liveUrl: "https://github.com/2510subham/chat_app",
    githubUrl: "https://github.com/2510subham/chat_app",
    stars: 16,
    forks: 3,
    category: "frontend",
    pinned: true,
    updatedAt: "2 months ago",
    updatedTimestamp: Date.now() - 60 * 86400000,
    isCurated: true,
  },
];

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const isCurrentYear = date.getFullYear() === now.getFullYear();
  if (isCurrentYear) {
    return `on ${months[date.getMonth()]} ${date.getDate()}`;
  }
  return `on ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function inferCategory(repo: GitHubRawRepo): "all" | "fullstack" | "frontend" | "ai" {
  const name = repo.name.toLowerCase();
  const desc = (repo.description || "").toLowerCase();
  const topics = (repo.topics || []).map((t) => t.toLowerCase());

  if (
    topics.some((t) => ["ai", "rag", "ml", "machine-learning", "llm", "deep-learning"].includes(t)) ||
    name.includes("ai") ||
    name.includes("rag") ||
    name.includes("analytics") ||
    desc.includes("rag") ||
    desc.includes("embeddings")
  ) {
    return "ai";
  }

  if (
    topics.some((t) => ["backend", "api", "node", "express", "mongodb", "fullstack", "docker"].includes(t)) ||
    name.includes("api") ||
    name.includes("backend") ||
    name.includes("fullstack") ||
    name.includes("mern") ||
    name.includes("booking") ||
    name.includes("influx") ||
    name.includes("telemetry") ||
    desc.includes("full-stack") ||
    desc.includes("backend") ||
    desc.includes("mongodb") ||
    desc.includes("express")
  ) {
    return "fullstack";
  }

  return "frontend";
}

interface ProjectsProps {
  showAllRepositoriesView?: boolean;
  onRepoCountChange?: (count: number) => void;
  onViewAllClick?: () => void;
}

const GITHUB_USERNAME = "2510subham";
const CACHE_KEY = `gh_repos_${GITHUB_USERNAME}`;
const CACHE_TTL = 15 * 60 * 1000; // 15 mins

export const Projects: React.FC<ProjectsProps> = ({
  showAllRepositoriesView = false,
  onRepoCountChange,
  onViewAllClick,
}) => {
  const [projectsList, setProjectsList] = useState<ProjectData[]>(initialProjects);
  const [starredSet, setStarredSet] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [repoTypeFilter, setRepoTypeFilter] = useState<"all" | "sources" | "forks">("all");
  const [sortBy, setSortBy] = useState<"updated" | "stars" | "name">("updated");
  const [previewProject, setPreviewProject] = useState<ProjectData | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLiveFromGitHub, setIsLiveFromGitHub] = useState<boolean>(false);
  const [lastSyncedTime, setLastSyncedTime] = useState<string | null>(null);

  // Transform raw GitHub repos into unified ProjectData
  const mergeReposWithCurated = useCallback((rawRepos: GitHubRawRepo[]): ProjectData[] => {
    const list: ProjectData[] = [];
    const matchedCuratedKeys = new Set<string>();

    for (const repo of rawRepos) {
      // Exclude special profile README repository "2510subham/2510subham"
      if (repo.name.toLowerCase() === GITHUB_USERNAME.toLowerCase()) {
        continue;
      }

      const lookupKey = repo.name.toLowerCase();
      const curated = CURATED_ENRICHMENTS[lookupKey];

      if (curated) {
        matchedCuratedKeys.add(lookupKey);
      }

      const lang = repo.language || "Other";
      const langColor = LANGUAGE_COLORS[lang] || "#8b949e";
      const updatedTimestamp = new Date(repo.updated_at).getTime();

      const liveUrl =
        curated?.liveUrl ||
        (repo.homepage && repo.homepage.trim() !== "" ? repo.homepage : repo.html_url);

      const technologies =
        curated?.technologies ||
        (repo.topics && repo.topics.length > 0
          ? repo.topics
          : repo.language
          ? [repo.language]
          : ["Open Source"]);

      const item: ProjectData = {
        id: String(repo.id),
        name: curated?.name || repo.name,
        repoName: repo.name,
        description:
          curated?.description ||
          repo.description ||
          "Open source project by Subham Agarwal on GitHub.",
        image: curated?.image || "/screenshot.jpg",
        primaryLanguage: lang,
        languageColor: langColor,
        technologies,
        liveUrl,
        githubUrl: repo.html_url,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        category: curated?.category || inferCategory(repo),
        pinned: !!curated?.pinned,
        updatedAt: formatRelativeTime(repo.updated_at),
        updatedTimestamp,
        isFork: repo.fork,
        topics: repo.topics || [],
        isCurated: !!curated,
      };

      list.push(item);
    }

    // Preserve any curated initial projects that weren't in public GitHub (e.g. Chatlytic-AI if private/special)
    for (const init of initialProjects) {
      const alreadyIncluded = list.some(
        (p) =>
          p.repoName.toLowerCase() === init.repoName.toLowerCase() ||
          p.name.toLowerCase() === init.name.toLowerCase()
      );
      if (!alreadyIncluded) {
        list.push(init);
      }
    }

    return list;
  }, []);

  // Fetch repositories from GitHub
  const fetchRepos = useCallback(
    async (forceRefresh = false) => {
      if (forceRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      try {
        // Check cache first if not force-refreshing
        if (!forceRefresh) {
          const cached = sessionStorage.getItem(CACHE_KEY);
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              if (Date.now() - parsed.timestamp < CACHE_TTL && Array.isArray(parsed.repos)) {
                const merged = mergeReposWithCurated(parsed.repos);
                setProjectsList(merged);
                setIsLiveFromGitHub(true);
                setLastSyncedTime(new Date(parsed.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
                if (onRepoCountChange) {
                  onRepoCountChange(merged.length);
                }
                setIsLoading(false);
                return;
              }
            } catch {
              // Cache read error, proceed to fetch
            }
          }
        }

        const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
        if (res.ok) {
          const data: GitHubRawRepo[] = await res.json();
          if (Array.isArray(data)) {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), repos: data })
            );
            const merged = mergeReposWithCurated(data);
            setProjectsList(merged);
            setIsLiveFromGitHub(true);
            setLastSyncedTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
            if (onRepoCountChange) {
              onRepoCountChange(merged.length);
            }
          }
        }
      } catch (err) {
        console.warn("Could not fetch GitHub repositories live:", err);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [mergeReposWithCurated, onRepoCountChange]
  );

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  // Dynamic list of languages found across current repositories
  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    projectsList.forEach((p) => {
      if (p.primaryLanguage && p.primaryLanguage !== "Other") {
        langs.add(p.primaryLanguage);
      }
    });
    return Array.from(langs).sort();
  }, [projectsList]);

  const toggleStar = (projectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    setStarredSet((prev) => {
      const isStarred = !prev[projectId];
      setProjectsList((current) =>
        current.map((p) =>
          p.id === projectId
            ? { ...p, stars: p.stars + (isStarred ? 1 : -1) }
            : p
        )
      );
      return { ...prev, [projectId]: isStarred };
    });
  };

  // Filter & Sort
  const filteredProjects = useMemo(() => {
    const list = projectsList.filter((proj) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        proj.name.toLowerCase().includes(q) ||
        proj.repoName.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.primaryLanguage.toLowerCase().includes(q) ||
        proj.technologies.some((t) => t.toLowerCase().includes(q)) ||
        (proj.topics && proj.topics.some((t) => t.toLowerCase().includes(q)));

      const matchesCategory =
        selectedCategory === "all" || proj.category === selectedCategory;

      const matchesLanguage =
        selectedLanguage === "all" ||
        proj.primaryLanguage.toLowerCase() === selectedLanguage.toLowerCase();

      const matchesType =
        repoTypeFilter === "all" ||
        (repoTypeFilter === "sources" && !proj.isFork) ||
        (repoTypeFilter === "forks" && !!proj.isFork);

      return matchesSearch && matchesCategory && matchesLanguage && matchesType;
    });

    // Apply Sorting
    return list.sort((a, b) => {
      if (sortBy === "stars") {
        return b.stars - a.stars;
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      // default: updated
      return b.updatedTimestamp - a.updatedTimestamp;
    });
  }, [projectsList, searchQuery, selectedCategory, selectedLanguage, repoTypeFilter, sortBy]);

  // Pinned projects for Overview
  const pinnedProjects = useMemo(() => {
    return projectsList.filter((p) => p.pinned).slice(0, 6);
  }, [projectsList]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Pinned Repositories Section (Shown on Overview or when not forced to all-repo view) */}
      {!showAllRepositoriesView && (
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "#e6edf3",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              Pinned Repositories
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "#848d97" }}>
              Customized showcase
            </Typography>
          </Box>

          {/* 2x3 Grid of Pinned Repos */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              gap: 2,
            }}
          >
            {pinnedProjects.map((project) => {
              const isStarred = !!starredSet[project.id];

              return (
                <Box
                  key={project.id}
                  sx={{
                    backgroundColor: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: "6px",
                    p: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "border-color 0.15s ease",
                    "&:hover": {
                      borderColor: "#8b949e",
                    },
                  }}
                >
                  {/* Top: Repo name + Public tag + Star button */}
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, minWidth: 0 }}>
                        <FolderGit2 size={16} color="#848d97" style={{ flexShrink: 0 }} />
                        <a
                          href={project.githubUrl || project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontWeight: 600,
                            fontSize: "0.92rem",
                            color: "#58a6ff",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {project.repoName}
                        </a>
                        <Box
                          component="span"
                          sx={{
                            border: "1px solid #30363d",
                            color: "#848d97",
                            fontSize: "0.68rem",
                            px: "6px",
                            py: "1px",
                            borderRadius: "20px",
                            fontWeight: 500,
                            flexShrink: 0,
                          }}
                        >
                          Public
                        </Box>
                      </Box>

                      {/* Star Button */}
                      <button
                        onClick={(e) => toggleStar(project.id, e)}
                        className="gh-btn"
                        style={{
                          padding: "3px 8px",
                          fontSize: "12px",
                          backgroundColor: "#21262d",
                          color: isStarred ? "#e3b341" : "#e6edf3",
                          borderColor: isStarred ? "#e3b341" : "#30363d",
                          flexShrink: 0,
                        }}
                        title={isStarred ? "Starred" : "Star this repository"}
                      >
                        <Star
                          size={13}
                          fill={isStarred ? "#e3b341" : "none"}
                          color={isStarred ? "#e3b341" : "#848d97"}
                        />
                        <span>{project.stars}</span>
                      </button>
                    </Box>

                    {/* Description */}
                    <Typography
                      sx={{
                        fontSize: "0.8125rem",
                        color: "#848d97",
                        lineHeight: 1.5,
                        mb: 2,
                      }}
                    >
                      {project.description}
                    </Typography>

                    {/* Technologies tags */}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 2 }}>
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <Box
                          key={idx}
                          sx={{
                            fontSize: "0.7rem",
                            color: "#58a6ff",
                            backgroundColor: "rgba(56, 139, 253, 0.1)",
                            borderRadius: "12px",
                            px: 1,
                            py: 0.2,
                            fontWeight: 500,
                          }}
                        >
                          {tech}
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  {/* Bottom: Language indicator, forks, live demo link */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      pt: 1.5,
                      borderTop: "1px solid #21262d",
                      fontSize: "0.75rem",
                      color: "#848d97",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.8 }}>
                      {/* Language Dot */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Box
                          sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: project.languageColor,
                          }}
                        />
                        <span>{project.primaryLanguage}</span>
                      </Box>

                      {/* Forks */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                        <GitFork size={13} color="#848d97" />
                        <span>{project.forks}</span>
                      </Box>
                    </Box>

                    {/* Actions: Live Demo + Preview */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <button
                        onClick={() => setPreviewProject(project)}
                        className="gh-btn"
                        style={{ padding: "2px 7px", fontSize: "11px" }}
                        title="Quick Preview"
                      >
                        <Eye size={12} />
                        <span>Preview</span>
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-btn"
                        style={{ padding: "2px 7px", fontSize: "11px", color: "#58a6ff" }}
                      >
                        <ExternalLink size={12} />
                        <span>Live App</span>
                      </a>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
          {/* View all repositories button at bottom of pinned section */}
          <Box sx={{ mt: 2.5, display: "flex", justifyContent: "center" }}>
            <a
              href="#projects"
              onClick={(e) => {
                if (onViewAllClick) {
                  e.preventDefault();
                  onViewAllClick();
                }
              }}
              className="gh-btn"
              style={{
                padding: "7px 16px",
                fontSize: "13px",
                color: "#58a6ff",
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <FolderGit2 size={15} />
              <span>View all {projectsList.length} repositories →</span>
            </a>
          </Box>
        </Box>
      )}

      {/* Full Repositories Explorer with Filter & Search (Shown ONLY in Repositories view) */}
      {showAllRepositoriesView && (
        <Box>
          {/* Header Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            borderBottom: "1px solid #21262d",
            pb: 1.5,
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
            <Typography
              sx={{
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#e6edf3",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <span>{showAllRepositoriesView ? "Repositories" : "All Repositories"}</span>
              <Box
                component="span"
                sx={{
                  fontSize: "0.75rem",
                  backgroundColor: "#21262d",
                  color: "#848d97",
                  borderRadius: "12px",
                  px: 1,
                  py: 0.2,
                  fontWeight: 500,
                }}
              >
                {filteredProjects.length}
              </Box>
            </Typography>
          </Box>

          {/* GitHub Live sync status indicator + Refresh button */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Tooltip
              title={
                isLiveFromGitHub
                  ? `Live repositories from GitHub (@${GITHUB_USERNAME})${lastSyncedTime ? ` • Synced at ${lastSyncedTime}` : ""}`
                  : "Fetching from GitHub API..."
              }
              arrow
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.7,
                  fontSize: "0.72rem",
                  color: isLiveFromGitHub ? "#3fb950" : "#848d97",
                  border: isLiveFromGitHub
                    ? "1px solid rgba(63, 185, 80, 0.3)"
                    : "1px solid #30363d",
                  borderRadius: "12px",
                  px: 1,
                  py: 0.3,
                  backgroundColor: isLiveFromGitHub
                    ? "rgba(46, 160, 67, 0.1)"
                    : "rgba(110, 118, 129, 0.1)",
                }}
              >
                <span
                  className={isLiveFromGitHub ? "pulse-dot" : ""}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: isLiveFromGitHub ? "#3fb950" : "#848d97",
                    display: "inline-block",
                  }}
                />
                <span>GitHub API Live</span>
              </Box>
            </Tooltip>

            <button
              onClick={() => fetchRepos(true)}
              disabled={isRefreshing}
              className="gh-btn"
              style={{
                padding: "3px 9px",
                fontSize: "12px",
                gap: 5,
                opacity: isRefreshing ? 0.7 : 1,
              }}
              title="Refresh repositories live from GitHub"
            >
              <RefreshCw size={12} className={isRefreshing ? "spin-icon" : ""} />
              <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
            </button>
          </Box>
        </Box>

        {/* Search, Filters, and Sorting Controls */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            mb: 2.5,
          }}
        >
          {/* Top Row: Search Input + Type Filter + Sort Dropdown */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1.5,
              alignItems: "center",
            }}
          >
            {/* Search Input */}
            <Box
              sx={{
                flexGrow: 1,
                minWidth: { xs: "100%", sm: 260 },
                position: "relative",
              }}
            >
              <input
                type="text"
                placeholder="Find a repository..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "6px 12px 6px 34px",
                  backgroundColor: "#0d1117",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                  fontSize: "14px",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              <Search
                size={15}
                color="#848d97"
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{
                    position: "absolute",
                    right: 8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "#848d97",
                    cursor: "pointer",
                    padding: 2,
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </Box>

            {/* Type selector (All, Sources, Forks) */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <span style={{ fontSize: "12px", color: "#848d97", marginRight: 4 }}>Type:</span>
              {(["all", "sources", "forks"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setRepoTypeFilter(t)}
                  className="gh-btn"
                  style={{
                    backgroundColor: repoTypeFilter === t ? "#1f6feb" : "#21262d",
                    color: repoTypeFilter === t ? "#ffffff" : "#848d97",
                    borderColor: repoTypeFilter === t ? "#388bfd" : "#30363d",
                    fontSize: "12px",
                    padding: "3px 8px",
                    textTransform: "capitalize",
                  }}
                >
                  {t}
                </button>
              ))}
            </Box>

            {/* Sort selector */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <ArrowUpDown size={14} color="#848d97" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "updated" | "stars" | "name")}
                style={{
                  backgroundColor: "#21262d",
                  color: "#e6edf3",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  padding: "4px 8px",
                  fontSize: "12px",
                  outline: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                <option value="updated">Sort: Last updated</option>
                <option value="name">Sort: Name</option>
                <option value="stars">Sort: Stars</option>
              </select>
            </Box>
          </Box>

          {/* Bottom Row: Language & Category Filter Pills */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              alignItems: "center",
              pt: 0.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mr: 1 }}>
              <Filter size={13} color="#848d97" />
              <span style={{ fontSize: "12px", color: "#848d97" }}>Language:</span>
            </Box>

            <button
              onClick={() => setSelectedLanguage("all")}
              className="gh-btn"
              style={{
                backgroundColor: selectedLanguage === "all" ? "#238636" : "#21262d",
                color: selectedLanguage === "all" ? "#ffffff" : "#848d97",
                borderColor: selectedLanguage === "all" ? "#2ea043" : "#30363d",
                fontSize: "11px",
                padding: "2px 8px",
              }}
            >
              All
            </button>

            {availableLanguages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className="gh-btn"
                style={{
                  backgroundColor: selectedLanguage === lang ? "#238636" : "#21262d",
                  color: selectedLanguage === lang ? "#ffffff" : "#848d97",
                  borderColor: selectedLanguage === lang ? "#2ea043" : "#30363d",
                  fontSize: "11px",
                  padding: "2px 8px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: LANGUAGE_COLORS[lang] || "#8b949e",
                    display: "inline-block",
                  }}
                />
                <span>{lang}</span>
              </button>
            ))}

            <Box sx={{ ml: "auto", display: "flex", gap: 0.6 }}>
              {[
                { id: "all", label: "All Categories" },
                { id: "ai", label: "AI & RAG" },
                { id: "fullstack", label: "Full Stack" },
                { id: "frontend", label: "Frontend" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="gh-btn"
                  style={{
                    backgroundColor: selectedCategory === cat.id ? "#388bfd26" : "transparent",
                    color: selectedCategory === cat.id ? "#58a6ff" : "#848d97",
                    borderColor: selectedCategory === cat.id ? "#388bfd" : "#30363d",
                    fontSize: "11px",
                    padding: "2px 7px",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Loading Spinner */}
        {isLoading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: 6,
              gap: 1.5,
              color: "#848d97",
            }}
          >
            <CircularProgress size={20} sx={{ color: "#58a6ff" }} />
            <span style={{ fontSize: "14px" }}>Fetching repositories from GitHub...</span>
          </Box>
        )}

        {/* Empty Search Results */}
        {!isLoading && filteredProjects.length === 0 && (
          <Box
            sx={{
              p: 6,
              textAlign: "center",
              border: "1px dashed #30363d",
              borderRadius: "6px",
              backgroundColor: "#161b22",
            }}
          >
            <FolderGit2 size={36} color="#848d97" style={{ marginBottom: 12 }} />
            <Typography sx={{ fontSize: "1rem", fontWeight: 600, color: "#e6edf3", mb: 0.5 }}>
              No repositories found
            </Typography>
            <Typography sx={{ fontSize: "0.85rem", color: "#848d97", mb: 2 }}>
              No repository matched your current search filters.
            </Typography>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedLanguage("all");
                setSelectedCategory("all");
                setRepoTypeFilter("all");
              }}
              className="gh-btn"
            >
              Reset Filters
            </button>
          </Box>
        )}

        {/* Repository List items */}
        {!isLoading && filteredProjects.length > 0 && (
          <Box sx={{ border: "1px solid #30363d", borderRadius: "6px", overflow: "hidden" }}>
            {filteredProjects.map((project, idx) => {
              const hasExternalDemo =
                project.liveUrl &&
                project.liveUrl.trim() !== "" &&
                project.liveUrl !== project.githubUrl &&
                !project.liveUrl.includes("github.com/2510subham");

              return (
                <Box
                  key={project.id}
                  sx={{
                    p: 2.2,
                    backgroundColor: "#161b22",
                    borderBottom:
                      idx < filteredProjects.length - 1 ? "1px solid #21262d" : "none",
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", md: "center" },
                    gap: 2,
                    transition: "background-color 0.1s",
                    "&:hover": {
                      backgroundColor: "#1c2128",
                    },
                  }}
                >
                  {/* Left repository details */}
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    {/* Repo Name + Badges */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.8, flexWrap: "wrap" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                        {project.isFork ? (
                          <GitFork size={15} color="#848d97" />
                        ) : (
                          <FolderGit2 size={15} color="#848d97" />
                        )}
                        <a
                          href={project.githubUrl || project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 600,
                            color: "#58a6ff",
                          }}
                        >
                          {project.repoName}
                        </a>
                      </Box>

                      {/* Public Badge */}
                      <Box
                        component="span"
                        sx={{
                          border: "1px solid #30363d",
                          color: "#848d97",
                          fontSize: "0.68rem",
                          px: "6px",
                          py: "1px",
                          borderRadius: "20px",
                          fontWeight: 500,
                        }}
                      >
                        Public
                      </Box>

                      {/* Forked Badge if isFork */}
                      {project.isFork && (
                        <Box
                          component="span"
                          sx={{
                            border: "1px solid #30363d",
                            color: "#d29922",
                            fontSize: "0.68rem",
                            px: "6px",
                            py: "1px",
                            borderRadius: "20px",
                            fontWeight: 500,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.4,
                          }}
                        >
                          <GitFork size={11} />
                          <span>Fork</span>
                        </Box>
                      )}

                      {/* Pinned Showcase Badge */}
                      {project.pinned && (
                        <Box
                          component="span"
                          sx={{
                            backgroundColor: "rgba(56, 139, 253, 0.15)",
                            color: "#58a6ff",
                            fontSize: "0.68rem",
                            px: "6px",
                            py: "1px",
                            borderRadius: "20px",
                            fontWeight: 500,
                          }}
                        >
                          Featured
                        </Box>
                      )}
                    </Box>

                    {/* Description */}
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#848d97",
                        lineHeight: 1.45,
                        mb: 1.2,
                        maxWidth: 780,
                      }}
                    >
                      {project.description}
                    </Typography>

                    {/* Topics / Technologies Pills */}
                    {project.technologies && project.technologies.length > 0 && (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 1.2 }}>
                        {project.technologies.slice(0, 5).map((tech, i) => (
                          <Box
                            key={i}
                            sx={{
                              fontSize: "0.7rem",
                              color: "#58a6ff",
                              backgroundColor: "rgba(56, 139, 253, 0.1)",
                              borderRadius: "12px",
                              px: 0.9,
                              py: 0.15,
                              fontWeight: 500,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.4,
                            }}
                          >
                            <Tag size={10} />
                            <span>{tech}</span>
                          </Box>
                        ))}
                      </Box>
                    )}

                    {/* Meta Row: Language dot, stars, forks, updated */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2.2,
                        fontSize: "0.75rem",
                        color: "#848d97",
                        flexWrap: "wrap",
                      }}
                    >
                      {/* Language Indicator */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Box
                          sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: project.languageColor,
                          }}
                        />
                        <span>{project.primaryLanguage}</span>
                      </Box>

                      {/* Stars */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                        <Star size={13} color="#848d97" />
                        <span>{project.stars}</span>
                      </Box>

                      {/* Forks */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                        <GitFork size={13} color="#848d97" />
                        <span>{project.forks}</span>
                      </Box>

                      <span>Updated {project.updatedAt}</span>
                    </Box>
                  </Box>

                  {/* Right Action buttons */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      flexShrink: 0,
                    }}
                  >
                    {/* Star Button */}
                    <button
                      onClick={(e) => toggleStar(project.id, e)}
                      className="gh-btn"
                      style={{
                        backgroundColor: "#21262d",
                        color: starredSet[project.id] ? "#e3b341" : "#e6edf3",
                        borderColor: starredSet[project.id] ? "#e3b341" : "#30363d",
                      }}
                    >
                      <Star
                        size={14}
                        fill={starredSet[project.id] ? "#e3b341" : "none"}
                        color={starredSet[project.id] ? "#e3b341" : "#848d97"}
                      />
                      <span>{starredSet[project.id] ? "Starred" : "Star"}</span>
                    </button>

                    {/* Preview Button (Modal) */}
                    <button
                      onClick={() => setPreviewProject(project)}
                      className="gh-btn"
                      title="Quick details modal"
                    >
                      <Eye size={13} />
                      <span>Preview</span>
                    </button>

                    {/* Live Demo or External Demo Button */}
                    {hasExternalDemo && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-btn"
                        style={{ color: "#3fb950", borderColor: "rgba(63, 185, 80, 0.4)" }}
                        title="Open live deployed demo"
                      >
                        <Globe size={13} />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {/* GitHub repo link */}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-btn"
                        title="View repository on GitHub"
                      >
                        <Github size={13} />
                      </a>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
      )}

      {/* Project Preview Dialog Modal */}
      {previewProject && (
        <Dialog
          open={!!previewProject}
          onClose={() => setPreviewProject(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "8px",
              color: "#e6edf3",
            },
          }}
        >
          <DialogTitle
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #30363d",
              py: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FolderGit2 size={18} color="#58a6ff" />
              <Typography sx={{ fontWeight: 600, fontSize: "1.1rem" }}>
                {previewProject.name} ({previewProject.repoName})
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => setPreviewProject(null)}
              sx={{ color: "#848d97" }}
            >
              <X size={18} />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            {previewProject.image && (
              <Box
                component="img"
                src={previewProject.image}
                alt={previewProject.name}
                sx={{
                  width: "100%",
                  maxHeight: 340,
                  objectFit: "cover",
                  borderRadius: "6px",
                  border: "1px solid #30363d",
                  mb: 2.5,
                }}
              />
            )}

            <Typography sx={{ fontSize: "0.95rem", color: "#e6edf3", mb: 2 }}>
              {previewProject.description}
            </Typography>

            <Typography
              sx={{
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#848d97",
                mb: 1,
              }}
            >
              Tech Stack & Topics:
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3 }}>
              {previewProject.technologies.map((tech, i) => (
                <Box
                  key={i}
                  sx={{
                    border: "1px solid #30363d",
                    backgroundColor: "#0d1117",
                    borderRadius: "6px",
                    px: 1.2,
                    py: 0.4,
                    fontSize: "0.8rem",
                    color: "#58a6ff",
                  }}
                >
                  {tech}
                </Box>
              ))}
            </Box>

            <Box sx={{ display: "flex", gap: 1.5, justifyContent: "flex-end", flexWrap: "wrap" }}>
              {previewProject.githubUrl && (
                <a
                  href={previewProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-btn"
                >
                  <Github size={15} />
                  <span>View on GitHub</span>
                </a>
              )}
              {previewProject.liveUrl && (
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-btn gh-btn-primary"
                >
                  <ExternalLink size={15} />
                  <span>Launch Application</span>
                </a>
              )}
            </Box>
          </DialogContent>
        </Dialog>
      )}
    </Box>
  );
};

export default Projects;
