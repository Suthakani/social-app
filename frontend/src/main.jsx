import { createRoot } from 'react-dom/client';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App';
const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#1d7bff' }, secondary: { main: '#f4511e', contrastText: '#fff' }, background: { default: '#0b1020', paper: '#0e1426' } },
  typography: { fontFamily: '"Baloo 2", sans-serif', button: { textTransform: 'none', fontWeight: 500 } },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999 } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
  },
});
createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider>
);