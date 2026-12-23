import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Button, TextField, Typography } from '@mui/material';
import { createComplex, errorMessage, getComplex, updateComplex, type Complex, type ComplexInput } from 'api';
import FormCard, { Fields, FormHeading } from 'components/utils/FormCard';
import Loading from 'components/utils/Loading';
import LocationPicker from 'components/utils/LocationPicker';
import LocationFields from 'components/utils/LocationFields';
import PageHeader from 'components/utils/PageHeader';
import PhotosField from 'components/utils/PhotosField';
import WeeklyScheduleEditor, { defaultSchedules } from 'components/utils/Schedule/WeeklyScheduleEditor';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { COMPLEJOS } from 'constants/routes';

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

  return (
    <FormCard error={error} busy={busy} submitLabel={submitLabel} onSubmit={submit}>
      <Fields>
        <TextField {...field('name', 'Nombre del complejo')} />
        <TextField {...field('phone', 'Teléfono')} />
        <LocationFields province={value.province} city={value.city} onChange={(province, city) => change({ province, city })} />
        <TextField {...field('street', 'Calle')} />
        <TextField {...field('number', 'Número')} />
        <TextField {...field('neighborhood', 'Barrio (opcional)', false)} />
      </Fields>
      <FormHeading>Ubicación en el mapa (opcional)</FormHeading>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>Tocá el mapa para marcar dónde está el complejo.</Typography>
      <LocationPicker
        value={value.latitude != null && value.longitude != null ? { latitude: value.latitude, longitude: value.longitude } : undefined}
        onChange={change}
      />
      <FormHeading>Horarios</FormHeading>
      <WeeklyScheduleEditor value={value.schedules} onChange={(schedules) => change({ schedules })} />
      <FormHeading>Fotos</FormHeading>
      <PhotosField value={value.photos} max={5} onChange={(photos) => change({ photos })} />
    </FormCard>
  );
}

export function RegisterComplejo() {
  const [created, setCreated] = useState('');
  if (created) {
    return (
      <>
        <PageHeader title={`Registramos ${created}`} />
        <Alert severity="info" sx={{ maxWidth: 640, mb: 2 }}>
          Queda pendiente de habilitación: el equipo de Rent Now lo revisa y después aparece en la web.
        </Alert>
        <Button component={Link} to={COMPLEJOS} state={{ all: true }} variant="contained">Ir a mis complejos</Button>
      </>
    );
  }
  return (
    <>
      <PageHeader title="Nuevo complejo" back={COMPLEJOS} />
      <ComplexForm submitLabel="Registrar complejo" onSubmit={async (input) => setCreated((await createComplex(input)).name)} />
    </>
  );
}

export function EditComplejo() {
  const { idComplejo } = useParams();
  const { data, loading, error } = useLoad(() => getComplex(idComplejo!), [idComplejo]);
  const alert = useAlert();
  if (loading || error || !data) return <Loading error={error} />;
  return (
    <>
      <PageHeader title="Mi complejo" />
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
    </>
  );
}
