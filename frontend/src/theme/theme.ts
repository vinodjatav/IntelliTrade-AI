import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1a237e',
    },
    secondary: {
      main: '#667eea',
    },
    success: {
      main: '#51cf66',
    },
    warning: {
      main: '#ffd43b',
    },
    error: {
      main: '#ff5252',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
});

export default theme;
