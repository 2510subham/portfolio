import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Portfolio from "./components/PortfolioMain";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#58a6ff", // GitHub Link Blue
      contrastText: "#0d1117",
    },
    secondary: {
      main: "#8b949e",
    },
    success: {
      main: "#238636", // GitHub Commit Green
      contrastText: "#ffffff",
    },
    info: {
      main: "#1f6feb",
    },
    background: {
      default: "#0d1117", // GitHub canvas default
      paper: "#161b22",   // GitHub canvas subtle / card surface
    },
    text: {
      primary: "#e6edf3",
      secondary: "#848d97",
    },
    divider: "#30363d",
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif',
    h1: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.25,
      color: "#e6edf3",
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.25,
      color: "#e6edf3",
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.25,
      color: "#e6edf3",
    },
    h4: {
      fontSize: "1.1rem",
      fontWeight: 600,
      lineHeight: 1.3,
      color: "#e6edf3",
    },
    body1: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
      color: "#e6edf3",
    },
    body2: {
      fontSize: "0.8125rem",
      lineHeight: 1.5,
      color: "#848d97",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
      fontSize: "0.875rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#0d1117",
          color: "#e6edf3",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          backgroundImage: "none",
          boxShadow: "none",
          "&:hover": {
            borderColor: "#8b949e",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          textTransform: "none",
          fontWeight: 500,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedPrimary: {
          backgroundColor: "#238636",
          color: "#ffffff",
          border: "1px solid rgba(240, 246, 252, 0.1)",
          "&:hover": {
            backgroundColor: "#2ea043",
          },
        },
        outlinedPrimary: {
          color: "#e6edf3",
          borderColor: "#30363d",
          backgroundColor: "#21262d",
          "&:hover": {
            backgroundColor: "#30363d",
            borderColor: "#8b949e",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontSize: "0.75rem",
          fontWeight: 500,
          height: 22,
        },
        outlined: {
          borderColor: "#30363d",
          color: "#848d97",
          backgroundColor: "transparent",
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Portfolio />
    </ThemeProvider>
  );
}

export default App;
