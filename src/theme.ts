// Tema común a rent-now-admin-web y rent-now-client-web: mantener los dos archivos iguales.
import { createTheme } from '@mui/material/styles';

const ink = '#1E293B';
/** Por debajo de 900 px se usa con el dedo: todo lo tocable mide al menos 44 px. */
const phone = '@media (max-width: 899.95px)';

const theme = createTheme({
  palette: {
    primary: { main: '#FCC931', light: '#FDE68A', dark: '#E0AC16', contrastText: ink },
    secondary: { main: ink, light: '#334155', dark: '#0F172A', contrastText: '#FFFFFF' },
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: ink, secondary: '#64748B' },
    success: { main: '#047857', light: '#D1FAE5', dark: '#065F46' },
    error: { main: '#DC2626', light: '#FEE2E2', dark: '#B91C1C' },
    divider: '#E2E8F0',
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { [phone]: { minHeight: 44 } },
        // El amarillo no se lee como texto sobre fondo claro.
        textPrimary: { color: ink },
        outlinedPrimary: { color: ink },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { [phone]: { minWidth: 44, minHeight: 44 } }, colorPrimary: { color: ink } },
    },
    MuiFormLabel: { styleOverrides: { root: { '&.Mui-focused': { color: ink } } } },
    MuiCheckbox: { styleOverrides: { root: { [phone]: { padding: 10 } } } },
    MuiMenuItem: { styleOverrides: { root: { [phone]: { minHeight: 44 } } } },
    MuiLink: { styleOverrides: { root: { color: ink, textDecorationColor: 'currentColor' } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, '&.Mui-selected': { color: ink } } } },
  },
});

export default theme;
