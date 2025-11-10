import React, { useState } from "react";
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  Typography,
  Button,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
} from "@mui/material";

function App() {
  // State for light/dark mode
  const [darkMode, setDarkMode] = useState(false);

  // Create MUI theme dynamically
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#1976d2" },
      secondary: { main: "#ff4081" },
    },
    typography: {
      h4: { fontWeight: "bold", marginBottom: "20px" },
      button: { textTransform: "none" },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Applies theme background/colors globally */}
      <div style={{ padding: "20px" }}>
        <FormControlLabel
          control={
            <Switch
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          }
          label="Toggle Dark Mode"
        />

        <Typography variant="h4">MUI Theme Customization Demo</Typography>

        <Card style={{ marginTop: "20px", padding: "20px" }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Buttons with Custom Theme
            </Typography>
            <Button
              variant="contained"
              color="primary"
              style={{ marginRight: "10px" }}
            >
              Primary
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              style={{ marginRight: "10px" }}
            >
              Secondary
            </Button>
            <Button
              variant="text"
              style={{ color: darkMode ? "#ffeb3b" : "#ff9800" }}
            >
              Custom Text
            </Button>
          </CardContent>
        </Card>
      </div>
    </ThemeProvider>
  );
}

export default App;
