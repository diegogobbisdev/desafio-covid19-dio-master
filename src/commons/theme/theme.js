import { createTheme } from '@mui/material/styles';

/**
 * Tema customizado para a aplicação COVID-19 Dashboard 2026
 * Utilizando Material Design 3 e MUI v5
 */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#5d78ff',
      light: '#7b92ff',
      dark: '#4158d0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#F7B829',
      light: '#fdc94d',
      dark: '#d4941d',
      contrastText: '#000000',
    },
    error: {
      main: '#E95078',
      light: '#ff6d99',
      dark: '#b0305c',
    },
    warning: {
      main: '#F7B829',
    },
    info: {
      main: '#5d78ff',
    },
    success: {
      main: '#67C887',
      light: '#9ff7a7',
      dark: '#3a9b5f',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    body2: {
      fontSize: '0.875rem',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            transition: 'box-shadow 0.3s ease-in-out',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
