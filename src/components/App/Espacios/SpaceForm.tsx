import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Card, CardContent, Grid, InputAdornment, MenuItem, TextField, Typography } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { errorMessage, type Space, type SpaceInput } from 'api';
import PhotosField from 'components/utils/PhotosField';
import { SPACE_STATUSES, SPACE_TYPES, TURN_MINUTES } from 'constants/spaces';

interface Props {
  space?: Space;
  submitLabel: string;
  onSubmit: (input: SpaceInput) => Promise<unknown>;
}

export default function SpaceForm({ space, submitLabel, onSubmit }: Props) {
  const [value, setValue] = useState({
    name: space?.name ?? '',
    spaceType: space?.spaceType ?? '',
    price: String(space?.price ?? ''),
    status: space?.status ?? 'Disponible',
    turnMinutes: String(space?.turnMinutes ?? 60),
  });
  const [photos, setPhotos] = useState(space?.photos ?? []);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!value.name.trim() || !value.spaceType) return setError('El nombre y el tipo de espacio son obligatorios.');
    if (!(Number(value.price) > 0)) return setError('El precio por hora debe ser mayor a cero.');
    setError('');
    setBusy(true);
    try {
      await onSubmit({ ...value, price: Number(value.price), turnMinutes: Number(value.turnMinutes), photos });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const field = (key: keyof typeof value, label: string, options?: string[]) => {
    // Un valor cargado fuera de la lista se conserva como opción.
    const all = options && value[key] && !options.includes(value[key]) ? [...options, value[key]] : options;
    return (
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          select={!!all}
          label={label}
          value={value[key]}
          onChange={(e) => setValue((v) => ({ ...v, [key]: e.target.value }))}
          type={key === 'price' ? 'number' : 'text'}
          InputProps={key === 'price' ? { startAdornment: <InputAdornment position="start">$</InputAdornment> } : undefined}
        >
          {all?.map((o) => (
            <MenuItem key={o} value={o}>{key === 'turnMinutes' ? `${o} minutos` : o}</MenuItem>
          ))}
        </TextField>
      </Grid>
    );
  };

  return (
    <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
      <CardContent sx={{ p: 4 }}>
        <Box component="form" noValidate onSubmit={submit}>
          <Grid container spacing={3}>
            {field('name', 'Nombre de la cancha *')}
            {field('spaceType', 'Deporte *', SPACE_TYPES)}
            {field('price', 'Precio por hora *')}
            {field('turnMinutes', 'Duración del turno', TURN_MINUTES.map(String))}
            {field('status', 'Estado', SPACE_STATUSES)}
          </Grid>
          <Typography variant="subtitle1" fontWeight={600} mt={3} mb={1}>Fotos</Typography>
          <PhotosField value={photos} max={3} onChange={setPhotos} />
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
            <Button type="submit" variant="contained" disabled={busy} startIcon={<SaveIcon />}>{submitLabel}</Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
