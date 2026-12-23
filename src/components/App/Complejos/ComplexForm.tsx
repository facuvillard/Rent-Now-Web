import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { Alert, Box, Button, Grid, Paper, TextField, Typography } from '@mui/material';
import { createComplex, errorMessage, getComplex, updateComplex, type Complex, type ComplexInput } from 'api';
import Loading from 'components/utils/Loading';
import LocationPicker from 'components/utils/LocationPicker';
import LocationFields from 'components/utils/LocationFields';
import PhotosField from 'components/utils/PhotosField';
import WeeklyScheduleEditor, { defaultSchedules } from 'components/utils/Schedule/WeeklyScheduleEditor';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import RegisterSuccessComplejo from './RegisterComplejo/RegisterSuccessComplejo';

type TextKey = 'name' | 'phone' | 'province' | 'city' | 'neighborhood' | 'street' | 'number';

function initial(complex?: Complex) {
  const text = (key: TextKey) => complex?.[key] ?? '';
  return {
    name: text('name'), phone: text('phone'), province: text('province'), city: text('city'),
    neighborhood: text('neighborhood'), street: text('street'), number: text('number'),
    photos: complex?.photos ?? [], schedules: defaultSchedules(complex?.schedules),
    latitude: complex?.latitude ?? undefined, longitude: complex?.longitude ?? undefined,
  };
}

function problem(v: ReturnType<typeof initial>) {
  if (v.name.trim().length < 3 || v.name.trim().length > 80) return 'El nombre debe tener entre 3 y 80 caracteres.';
  if (v.phone.trim().length < 6) return 'Ingresá un teléfono de contacto.';
  if (!v.province || !v.city || !v.street || !v.number) return 'Completá provincia, ciudad, calle y número.';
  return '';
}

function ComplexForm({ complex, submitLabel, onSubmit }: { complex?: Complex; submitLabel: string; onSubmit: (input: ComplexInput) => Promise<unknown> }) {
  const [value, setValue] = useState(() => initial(complex));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (part: Partial<typeof value>) => setValue((v) => ({ ...v, ...part }));

  const field = (key: TextKey, label: string, required = true) => ({
    fullWidth: true,
    label,
    required,
    value: value[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => change({ [key]: e.target.value }),
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = problem(value);
    setError(found);
    if (found) return;
    setBusy(true);
    try {
      await onSubmit(value);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const heading = (text: string) => <Typography variant="h6" fontWeight={700} mt={4} mb={2}>{text}</Typography>;

  return (
    <Paper elevation={0} sx={{ maxWidth: 900, mx: 'auto', p: 3, border: '1px solid #E2E8F0', borderRadius: 3 }}>
      <Box component="form" noValidate onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={8}><TextField {...field('name', 'Nombre del complejo')} /></Grid>
          <Grid item xs={12} sm={4}><TextField {...field('phone', 'Teléfono')} /></Grid>
          <Grid item xs={12}>
            <LocationFields province={value.province} city={value.city} onChange={(province, city) => change({ province, city })} />
          </Grid>
          <Grid item xs={12} sm={5}><TextField {...field('street', 'Calle')} /></Grid>
          <Grid item xs={6} sm={3}><TextField {...field('number', 'Número')} /></Grid>
          <Grid item xs={6} sm={4}><TextField {...field('neighborhood', 'Barrio', false)} /></Grid>
        </Grid>
        {heading('Ubicación en el mapa (opcional)')}
        <Typography variant="body2" color="text.secondary" mb={1}>Tocá el mapa para marcar dónde está el complejo.</Typography>
        <LocationPicker
          value={value.latitude != null && value.longitude != null ? { latitude: value.latitude, longitude: value.longitude } : undefined}
          onChange={change}
        />
        {heading('Horarios')}
        <WeeklyScheduleEditor value={value.schedules} onChange={(schedules) => change({ schedules })} />
        {heading('Fotos')}
        <PhotosField value={value.photos} max={5} onChange={(photos) => change({ photos })} />
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        <Box display="flex" justifyContent="flex-end" mt={3}>
          <Button type="submit" variant="contained" disabled={busy}>{submitLabel}</Button>
        </Box>
      </Box>
    </Paper>
  );
}

export function RegisterComplejo() {
  const [created, setCreated] = useState('');
  if (created) return <RegisterSuccessComplejo name={created} />;
  return <ComplexForm submitLabel="Registrar complejo" onSubmit={async (input) => setCreated((await createComplex(input)).name)} />;
}

export function EditComplejo() {
  const { idComplejo } = useParams();
  const { data, loading, error } = useLoad(() => getComplex(idComplejo!), [idComplejo]);
  const alert = useAlert();
  if (loading || error || !data) return <Loading error={error} />;
  return (
    <Box sx={{ py: 2 }}>
      <ComplexForm
        key={data.id}
        complex={data}
        submitLabel="Guardar cambios"
        onSubmit={async (input) => {
          await updateComplex(data.id, input);
          alert.success('Los cambios se guardaron');
        }}
      />
      {alert.node}
    </Box>
  );
}
