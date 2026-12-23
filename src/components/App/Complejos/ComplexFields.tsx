import { Alert, Box, Button, Grid, InputAdornment, TextField } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import TwitterIcon from '@mui/icons-material/Twitter';
import type { ComplexInput } from 'api';
import LocationFields from 'components/utils/LocationFields';
import MapView from 'components/utils/MapView';

interface Props {
  value: ComplexInput;
  onChange: (change: Partial<ComplexInput>) => void;
}

export function basicError({ name = '', phone = '', email = '' }: ComplexInput) {
  if (name.trim().length < 3 || name.trim().length > 80) return 'El nombre debe tener entre 3 y 80 caracteres.';
  if (phone.trim().length < 6) return 'Ingresá un teléfono de contacto.';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Ingresá un correo electrónico válido.';
  return '';
}

export function locationError({ province, city, street, number }: ComplexInput) {
  return province && city && street && number ? '' : 'Completá provincia, ciudad, calle y número.';
}

export function BasicFields({ value, onChange, lockName }: Props & { lockName?: boolean }) {
  const field = (key: 'name' | 'phone' | 'email' | 'facebook' | 'instagram' | 'twitter', label: string) => ({
    fullWidth: true,
    label,
    value: value[key] ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange({ [key]: e.target.value }),
  });
  const icon = (node: React.ReactNode) => ({ startAdornment: <InputAdornment position="start">{node}</InputAdornment> });

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <TextField {...field('name', 'Nombre del Complejo')} required disabled={lockName} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField {...field('phone', 'Teléfono de Contacto')} required />
      </Grid>
      <Grid item xs={12}>
        <TextField {...field('email', 'Correo Electrónico')} type="email" required />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField {...field('facebook', 'Facebook')} InputProps={icon(<FacebookIcon sx={{ color: '#1877F2' }} />)} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField {...field('instagram', 'Instagram')} InputProps={icon(<InstagramIcon sx={{ color: '#E4405F' }} />)} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField {...field('twitter', 'Twitter / X')} InputProps={icon(<TwitterIcon sx={{ color: '#1DA1F2' }} />)} />
      </Grid>
    </Grid>
  );
}

export function AddressFields({ value, onChange }: Props) {
  const position = value.latitude != null && value.longitude != null ? { lat: value.latitude, lng: value.longitude } : null;
  const pick = ({ lat, lng }: { lat: number; lng: number }) => onChange({ latitude: lat, longitude: lng });
  const field = (key: 'street' | 'number' | 'neighborhood', label: string) => ({
    fullWidth: true,
    margin: 'normal' as const,
    label,
    value: value[key] ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange({ [key]: e.target.value }),
  });

  return (
    <Box>
      <MapView position={position} onPick={pick} />
      <Button
        size="small"
        startIcon={<MyLocationIcon />}
        sx={{ mt: 1 }}
        onClick={() => navigator.geolocation?.getCurrentPosition(({ coords }) => pick({ lat: coords.latitude, lng: coords.longitude }), () => {})}
      >
        Usar mi ubicación actual
      </Button>
      {!position && (
        <Alert severity="warning" sx={{ mt: 1 }}>
          Sin un punto marcado, el complejo no aparece en las búsquedas por cercanía.
        </Alert>
      )}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <LocationFields province={value.province ?? ''} city={value.city ?? ''} onChange={(province, city) => onChange({ province, city })} />
        </Grid>
        <Grid item xs={12} sm={5}>
          <TextField {...field('street', 'Calle')} required />
        </Grid>
        <Grid item xs={6} sm={3}>
          <TextField {...field('number', 'Número')} required />
        </Grid>
        <Grid item xs={6} sm={4}>
          <TextField {...field('neighborhood', 'Barrio')} />
        </Grid>
      </Grid>
    </Box>
  );
}
