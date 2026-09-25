import React, { useState } from "react";
import {
  Box,
  Typography,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  MessageSquare,
  Send,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Code,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";

export const Contact: React.FC = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [selectedLabel, setSelectedLabel] = useState<string>("collaboration");
  const [submittedToast, setSubmittedToast] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const email = "subhamagarwal400@gmail.com";
  const phone = "+91 9433 214 282";

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`[${selectedLabel.toUpperCase()}] ${title || "Portfolio Connection"}`);
    const mailtoBody = encodeURIComponent(`${message}\n\nSent from GitHub Portfolio Interface`);
    window.open(`mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`, "_blank");
    setSubmittedToast(true);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
      {/* Section Header */}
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
          <MessageSquare size={18} color="#58a6ff" />
          <Typography sx={{ fontSize: "1.1rem", fontWeight: 600, color: "#e6edf3" }}>
            Discussions & Contact
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            border: "1px solid #238636",
            color: "#3fb950",
            borderRadius: "12px",
            px: 1,
            py: 0.2,
            fontSize: "0.72rem",
            fontWeight: 600,
          }}
        >
          ● Active & Responding
        </Box>
      </Box>

      {/* Main Grid: Issue Creator on Left, Contact Details on Right */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.5fr 1fr" },
          gap: 3,
        }}
      >
        {/* GitHub "New Issue" styled Form */}
        <Box
          sx={{
            backgroundColor: "#161b22",
            border: "1px solid #30363d",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {/* Header Bar */}
          <Box
            sx={{
              p: 2,
              backgroundColor: "#0d1117",
              borderBottom: "1px solid #30363d",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#3fb950",
              }}
            />
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 600, color: "#e6edf3" }}>
              Open a New Inquiry / Discussion
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ p: { xs: 2, sm: 2.5 }, display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* Title input */}
            <Box>
              <Typography
                component="label"
                sx={{
                  display: "block",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "#e6edf3",
                  mb: 0.6,
                }}
              >
                Inquiry Title / Subject
              </Typography>
              <input
                type="text"
                required
                placeholder="e.g. [Hiring] Full Stack Engineer role at YourCompany"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  backgroundColor: "#0d1117",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                  fontSize: "14px",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
            </Box>

            {/* Labels Selector */}
            <Box>
              <Typography
                sx={{
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "#e6edf3",
                  mb: 0.6,
                }}
              >
                Topic Label
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {[
                  { id: "hiring", label: "🎯 Full-Time Hiring", color: "#238636" },
                  { id: "collaboration", label: "🤝 Project / Freelance", color: "#1f6feb" },
                  { id: "tech", label: "💬 Technical Chat", color: "#8957e5" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedLabel(item.id)}
                    style={{
                      backgroundColor:
                        selectedLabel === item.id ? item.color : "#21262d",
                      color: "#ffffff",
                      border: "1px solid",
                      borderColor:
                        selectedLabel === item.id ? item.color : "#30363d",
                      borderRadius: "16px",
                      padding: "3px 10px",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </Box>
            </Box>

            {/* Message input */}
            <Box>
              <Typography
                component="label"
                sx={{
                  display: "block",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "#e6edf3",
                  mb: 0.6,
                }}
              >
                Message Markdown Body
              </Typography>
              <textarea
                required
                rows={6}
                placeholder="Hi Subham, we saw your portfolio and would like to talk about opportunities at our team..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  backgroundColor: "#0d1117",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                  fontSize: "14px",
                  outline: "none",
                  fontFamily: "var(--font-mono)",
                  lineHeight: 1.5,
                  resize: "vertical",
                }}
              />
            </Box>

            {/* Submit button */}
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="submit"
                className="gh-btn gh-btn-primary"
                style={{ padding: "8px 18px", fontSize: "14px" }}
              >
                <Send size={15} />
                <span>Submit & Dispatch Email</span>
              </button>
            </Box>
          </Box>
        </Box>

        {/* Direct Channels Card */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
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
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "#e6edf3",
                mb: 2,
              }}
            >
              Direct Contact Details
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {/* Email */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.5,
                  backgroundColor: "#0d1117",
                  border: "1px solid #21262d",
                  borderRadius: "6px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
                  <Mail size={16} color="#58a6ff" />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: "0.75rem", color: "#848d97" }}>Email</Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#e6edf3",
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {email}
                    </Typography>
                  </Box>
                </Box>
                <Tooltip title={copiedField === "email" ? "Copied!" : "Copy email"}>
                  <button
                    onClick={() => handleCopy(email, "email")}
                    className="gh-btn"
                    style={{ padding: "4px 8px" }}
                  >
                    {copiedField === "email" ? <Check size={14} color="#3fb950" /> : <Copy size={14} />}
                  </button>
                </Tooltip>
              </Box>

              {/* Phone */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.5,
                  backgroundColor: "#0d1117",
                  border: "1px solid #21262d",
                  borderRadius: "6px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                  <Phone size={16} color="#3fb950" />
                  <Box>
                    <Typography sx={{ fontSize: "0.75rem", color: "#848d97" }}>Phone</Typography>
                    <Typography sx={{ fontSize: "0.85rem", color: "#e6edf3", fontWeight: 500 }}>
                      {phone}
                    </Typography>
                  </Box>
                </Box>
                <Tooltip title={copiedField === "phone" ? "Copied!" : "Copy phone"}>
                  <button
                    onClick={() => handleCopy(phone, "phone")}
                    className="gh-btn"
                    style={{ padding: "4px 8px" }}
                  >
                    {copiedField === "phone" ? <Check size={14} color="#3fb950" /> : <Copy size={14} />}
                  </button>
                </Tooltip>
              </Box>

              {/* Location */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  p: 1.5,
                  backgroundColor: "#0d1117",
                  border: "1px solid #21262d",
                  borderRadius: "6px",
                }}
              >
                <MapPin size={16} color="#f0883e" />
                <Box>
                  <Typography sx={{ fontSize: "0.75rem", color: "#848d97" }}>Location</Typography>
                  <Typography sx={{ fontSize: "0.85rem", color: "#e6edf3", fontWeight: 500 }}>
                    Kolkata, West Bengal, India
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Social Profiles Card */}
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
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "#e6edf3",
                mb: 2,
              }}
            >
              Developer Network
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              <a
                href="https://github.com/2510subham"
                target="_blank"
                rel="noopener noreferrer"
                className="gh-btn"
                style={{ justifyContent: "space-between", padding: "8px 12px" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Github size={16} />
                  <span>GitHub (@2510subham)</span>
                </Box>
                <ExternalLink size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/subham-agarwal-7553651a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="gh-btn"
                style={{ justifyContent: "space-between", padding: "8px 12px" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Linkedin size={16} color="#58a6ff" />
                  <span>LinkedIn Profile</span>
                </Box>
                <ExternalLink size={13} />
              </a>

              <a
                href="https://leetcode.com/u/AgrwalSubham25102001/"
                target="_blank"
                rel="noopener noreferrer"
                className="gh-btn"
                style={{ justifyContent: "space-between", padding: "8px 12px" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Code size={16} color="#d29922" />
                  <span>LeetCode Profile</span>
                </Box>
                <ExternalLink size={13} />
              </a>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Snackbar feedback */}
      <Snackbar
        open={submittedToast}
        autoHideDuration={3000}
        onClose={() => setSubmittedToast(false)}
      >
        <Alert severity="success" sx={{ bgcolor: "#238636", color: "#ffffff" }}>
          Email draft created! Check your mail client to send.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
