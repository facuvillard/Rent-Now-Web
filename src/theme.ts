// Tema común a rent-now-admin-web y rent-now-client-web: mantener los dos archivos iguales.
import { createTheme } from '@mui/material/styles';
import { esES } from '@mui/material/locale';

const ink = '#1D1D1F';
/** El amarillo del logo: solo para la acción principal y lo elegido, siempre con texto en tinta. */
const yellow = '#FFCC00';
const line = '#DEDEE0';
/** Todo lo tocable mide al menos esto. */
const touch = 44;

const theme = createTheme(
  {
    palette: {
      primary: { main: ink, contrastText: '#FFFFFF' },
      secondary: { main: yellow, dark: '#EDBD00', light: '#FFF3BF', contrastText: ink },
      background: { default: '#F5F5F6', paper: '#FFFFFF' },
      text: { primary: ink, secondary: '#626266' },
      success: { main: '#1B7A46' },
      warning: { main: '#935F00' },
      error: { main: '#C22F1F' },
      info: { main: '#3D5A80' },
      divider: line,
    },
    typography: {
      fontFamily: "'Archivo Variable', system-ui, sans-serif",
      // Cuatro tamaños: título de pantalla, de sección, de tarjeta y texto.
      h1: { fontSize: '1.625rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.01em' },
      h2: { fontSize: '1.1875rem', fontWeight: 700, lineHeight: 1.3 },
      h3: { fontSize: '1rem', fontWeight: 700, lineHeight: 1.4 },
      button: { textTransform: 'none', fontWeight: 650, fontSize: '1rem' },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          'input, button, select, textarea, .leaflet-container': { fontFamily: 'inherit' },
          '.leaflet-container': { fontSize: '0.875rem' },
        },
      },
      MuiAppBar: { defaultProps: { elevation: 0, color: 'primary' } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiCard: { defaultProps: { variant: 'outlined' } },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: touch,
            variants: [
              // La acción principal de cada pantalla.
              { props: { variant: 'contained', color: 'primary' }, style: { backgroundColor: yellow, color: ink, '&:hover': { backgroundColor: '#EDBD00' } } },
              { props: { variant: 'outlined', color: 'primary' }, style: { borderColor: line, backgroundColor: '#FFFFFF' } },
            ],
          },
        },
      },
      MuiIconButton: { styleOverrides: { root: { minWidth: touch, minHeight: touch } } },
      MuiToggleButton: { styleOverrides: { root: { minHeight: touch, textTransform: 'none', padding: '0 16px', color: ink, '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: yellow, color: ink } } } },
      MuiMenuItem: { styleOverrides: { root: { minHeight: touch } } },
      MuiTab: { styleOverrides: { root: { minHeight: 48, fontWeight: 650 } } },
      MuiTabs: { styleOverrides: { indicator: { height: 4, backgroundColor: yellow } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
      MuiDialog: {
        styleOverrides: {
          // En el teléfono es una hoja anclada abajo.
          container: { '@media (max-width: 599.95px)': { alignItems: 'flex-end' } },
          paper: { '@media (max-width: 599.95px)': { '&:not(.MuiDialog-paperFullScreen)': { margin: 0, width: '100%', maxWidth: '100%', maxHeight: '92%', borderRadius: '16px 16px 0 0' } } },
        },
      },
      MuiDialogTitle: { styleOverrides: { root: { fontSize: '1.1875rem', fontWeight: 700 } } },
      MuiDialogActions: {
        styleOverrides: {
          // Botones a todo el ancho en el teléfono, con la acción principal arriba.
          root: {
            padding: '8px 24px 20px',
            '@media (max-width: 599.95px)': { flexDirection: 'column-reverse', gap: 8, '&& > *': { width: '100%', margin: 0 } },
          },
        },
      },
    },
  },
  esES,
);

export default theme;
