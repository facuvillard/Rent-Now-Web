import { Box } from '@mui/material';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';

/** Foto cuadrada de una tarjeta, o un ícono si no hay. */
export default function Thumb({ src }: { src?: string }) {
  const size = { width: 104, minHeight: 104, flexShrink: 0 };
  if (src) return <Box component="img" src={src} alt="" sx={{ ...size, objectFit: 'cover' }} />;
  return <Box sx={{ ...size, display: 'grid', placeItems: 'center', bgcolor: 'secondary.light' }}><SportsSoccerIcon fontSize="large" /></Box>;
}
