import { useState, type FormEvent, type ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Grid, InputAdornment, Stack, TextField, Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getComplex, requestComplexDeletion, updateComplex, type Complex, type ComplexInput } from 'api';
import Modal from 'components/utils/Dialog/Dialog';
import Loading from 'components/utils/Loading';
import PhotosField from 'components/utils/PhotosField';
import WeeklyScheduleEditor, { defaultSchedules } from 'components/utils/Schedule/WeeklyScheduleEditor';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { AddressFields, BasicFields, basicError, locationError } from '../ComplexFields';

/** Cada sección guarda solo sus campos, así no pisa las demás. */
type Save = (change: ComplexInput) => Promise<boolean>;
interface SectionProps {
  complex: Complex;
  save: Save;
  warn: (text: string) => void;
}

function SaveForm({ children, onSave, label }: { children: ReactNode; onSave: () => Promise<unknown> | void; label: string }) {
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    await onSave();
    setBusy(false);
  };
  return (
    <Box component="form" noValidate onSubmit={submit}>
      {children}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Button type="submit" variant="contained" disabled={busy}>{label}</Button>
      </Box>
    </Box>
  );
}

const text = (v: string | null) => v ?? '';

function BasicSection({ complex, save, warn }: SectionProps) {
  const [value, setValue] = useState<ComplexInput>({
    name: complex.name, phone: text(complex.phone), email: text(complex.email),
    facebook: text(complex.facebook), instagram: text(complex.instagram), twitter: text(complex.twitter),
  });
  return (
    <SaveForm
      label="Guardar Cambios"
      onSave={() => {
        const problem = basicError(value);
        if (problem) return warn(problem);
        const { name: _, ...change } = value;
        return save(change);
      }}
    >
      <BasicFields value={value} lockName onChange={(c) => setValue((v) => ({ ...v, ...c }))} />
    </SaveForm>
  );
}

function LocationSection({ complex, save, warn }: SectionProps) {
  const [value, setValue] = useState<ComplexInput>({
    province: text(complex.province), city: text(complex.city), neighborhood: text(complex.neighborhood),
    street: text(complex.street), number: text(complex.number),
    latitude: complex.latitude ?? undefined, longitude: complex.longitude ?? undefined,
  });
  return (
    <SaveForm label="Guardar Ubicación" onSave={() => (locationError(value) ? warn(locationError(value)) : save(value))}>
      <AddressFields value={value} onChange={(c) => setValue((v) => ({ ...v, ...c }))} />
    </SaveForm>
  );
}

function ScheduleSection({ complex, save }: SectionProps) {
  const [schedules, setSchedules] = useState(() => defaultSchedules(complex.schedules));
  return (
    <SaveForm label="Actualizar Horarios" onSave={() => save({ schedules })}>
      <Alert severity="warning" sx={{ mb: 2 }}>Los cambios afectan los turnos que se pueden reservar a partir de ahora.</Alert>
      <WeeklyScheduleEditor value={schedules} onChange={setSchedules} />
    </SaveForm>
  );
}

function PhotosSection({ complex, save }: SectionProps) {
  const [photos, setPhotos] = useState(complex.photos);
  return (
    <PhotosField
      value={photos}
      max={5}
      onChange={async (next) => {
        setPhotos(next);
        // Si no se pudo guardar, se muestra lo que quedó en el servidor.
        if (!(await save({ photos: next }))) setPhotos(photos);
      }}
    />
  );
}

const PARAMETERS = [
  { key: 'depositPercent', label: 'Seña', unit: '%', help: 'Porcentaje del turno que se pide como seña.' },
  { key: 'minHoursBeforeBooking', label: 'Anticipación mínima para reservar', unit: 'horas', help: 'Para turnos pedidos desde la app.' },
  { key: 'cancellationHours', label: 'Plazo para cancelar', unit: 'horas antes', help: 'Hasta cuándo el cliente puede cancelar.' },
] as const;

function ParametersSection({ complex, save, warn }: SectionProps) {
  const [value, setValue] = useState(() =>
    Object.fromEntries(PARAMETERS.map((p) => [p.key, String(complex.bookingParameters?.[p.key] ?? '')])),
  );
  const submit = () => {
    const numbers = PARAMETERS.map((p) => (value[p.key] === '' ? undefined : Number(value[p.key])));
    if (numbers.some((n) => n !== undefined && (!Number.isInteger(n) || n < 0)) || (numbers[0] ?? 0) > 100) {
      return warn('Usá números enteros positivos (la seña, hasta 100).');
    }
    return save({ bookingParameters: Object.fromEntries(PARAMETERS.map((p, i) => [p.key, numbers[i]])) });
  };
  return (
    <SaveForm label="Actualizar Parámetros" onSave={submit}>
      <Grid container spacing={2}>
        {PARAMETERS.map((p) => (
          <Grid item xs={12} md={4} key={p.key}>
            <TextField
              fullWidth
              type="number"
              label={p.label}
              helperText={p.help}
              value={value[p.key]}
              onChange={(e) => setValue((v) => ({ ...v, [p.key]: e.target.value }))}
              InputProps={{ endAdornment: <InputAdornment position="end">{p.unit}</InputAdornment> }}
            />
          </Grid>
        ))}
      </Grid>
    </SaveForm>
  );
}

function DeletionSection({ complex, warn }: SectionProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  if (sent) return <Alert severity="success">Recibimos tu solicitud de baja. El equipo de Rent Now la va a revisar.</Alert>;

  const send = async () => {
    if (!reason.trim()) return warn('Contanos el motivo de la baja.');
    setBusy(true);
    try {
      await requestComplexDeletion(complex.id, reason);
      setSent(true);
    } catch (e) {
      warn(e instanceof Error ? e.message : 'No se pudo enviar la solicitud');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box>
      <Typography sx={{ mb: 2 }}>Se envía un pedido al equipo de Rent Now. El complejo sigue activo hasta que lo procesen.</Typography>
      <Button variant="contained" color="error" onClick={() => setOpen(true)}>Solicitar Baja del Complejo</Button>
      <Modal title="¿Confirmas la solicitud de baja?" open={open} setOpen={setOpen}>
        <TextField fullWidth multiline rows={3} label="Motivo de la baja" value={reason} onChange={(e) => setReason(e.target.value)} />
        <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
          <Button color="inherit" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button variant="contained" color="error" disabled={busy} onClick={send}>Confirmar Solicitud</Button>
        </Stack>
      </Modal>
    </Box>
  );
}

const SECTIONS = [
  ['Datos Básicos', BasicSection],
  ['Ubicación', LocationSection],
  ['Días y Horarios de Atención', ScheduleSection],
  ['Galería de Fotos', PhotosSection],
  ['Configuración de Reservas', ParametersSection],
  ['Solicitud de Baja del Complejo', DeletionSection],
] as const;

export default function EditComplejo() {
  const { idComplejo } = useParams();
  const navigate = useNavigate();
  const alert = useAlert();
  const { data: complex, loading, error } = useLoad(() => getComplex(idComplejo!), [idComplejo]);

  if (loading || error || !complex) return <Loading error={error} />;

  const save: Save = async (change) => {
    try {
      await updateComplex(complex.id, change);
      alert.success('Los cambios se guardaron con éxito');
      return true;
    } catch (e) {
      alert.fail(e);
      return false;
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      <Button variant="outlined" color="inherit" startIcon={<ArrowBackIcon />} onClick={() => navigate(`/app/complejos/${complex.id}`)} sx={{ mb: 2 }}>
        Volver
      </Button>
      <Typography variant="h5" fontWeight={700} mb={2}>Editar Complejo: {complex.name}</Typography>
      {SECTIONS.map(([title, Section], i) => (
        <Accordion key={title} defaultExpanded={i === 0} TransitionProps={{ unmountOnExit: false }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" fontWeight={600}>{title}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Section complex={complex} save={save} warn={alert.warn} />
          </AccordionDetails>
        </Accordion>
      ))}
      {alert.node}
    </Box>
  );
}
