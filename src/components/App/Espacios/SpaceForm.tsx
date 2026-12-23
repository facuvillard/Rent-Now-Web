import { useState, type FormEvent } from 'react';
import { InputAdornment, MenuItem, TextField } from '@mui/material';
import { errorMessage, type Space, type SpaceInput } from 'api';
import FormCard, { Fields, FormHeading } from 'components/utils/FormCard';
import PhotosField from 'components/utils/PhotosField';
import { sportName, SPACE_STATUSES, SPACE_TYPES, TURN_MINUTES } from 'constants/spaces';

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
    if (!value.name.trim() || !value.spaceType) return setError('El nombre y el deporte son obligatorios.');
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
    const show = (o: string) => (key === 'turnMinutes' ? `${o} minutos` : key === 'spaceType' ? sportName(o) : o);
    return (
      <TextField
        fullWidth
        select={!!all}
        label={label}
        value={value[key]}
        onChange={(e) => setValue((v) => ({ ...v, [key]: e.target.value }))}
        type={key === 'price' ? 'number' : 'text'}
        slotProps={key === 'price' ? { input: { startAdornment: <InputAdornment position="start">$</InputAdornment> } } : undefined}
      >
        {all?.map((o) => <MenuItem key={o} value={o}>{show(o)}</MenuItem>)}
      </TextField>
    );
  };

  return (
    <FormCard error={error} busy={busy} submitLabel={submitLabel} onSubmit={submit}>
      <Fields>
        {field('name', 'Nombre de la cancha')}
        {field('spaceType', 'Deporte', SPACE_TYPES)}
        {field('price', 'Precio por hora')}
        {field('turnMinutes', 'Duración del turno', TURN_MINUTES.map(String))}
        {field('status', 'Estado', SPACE_STATUSES)}
      </Fields>
      <FormHeading>Fotos</FormHeading>
      <PhotosField value={photos} max={3} onChange={setPhotos} />
    </FormCard>
  );
}
