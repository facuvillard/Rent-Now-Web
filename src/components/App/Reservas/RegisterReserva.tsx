import { useState, type FormEvent } from 'react';
import {
  Alert, Box, Button, Checkbox, CircularProgress, FormControlLabel, Grid, IconButton, InputAdornment, MenuItem, TextField, Typography,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SearchIcon from '@mui/icons-material/Search';
import {
  addClient, createBooking, createSeries, errorMessage, findClients, getSlots, setBookingPaid, type Client, type Space,
} from 'api';
import { useLoad } from 'components/utils/useLoad';
import { fullName, money, shortDate, time, toDateInput } from 'utils/format';

const DURATIONS = [
  [60, '1 hora'],
  [90, '1 hora y 30 minutos'],
  [120, '2 horas'],
] as const;

interface Props {
  complexId: string;
  space: Space;
  onCreated: (message: string) => void;
}

/** Reserva de mostrador: los horarios libres los calcula la API. */
export default function RegisterReserva({ complexId, space, onCreated }: Props) {
  const [date, setDate] = useState(() => toDateInput(new Date()));
  const [minutes, setMinutes] = useState(60);
  const [start, setStart] = useState('');
  const [paid, setPaid] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [until, setUntil] = useState('');
  const [isNew, setIsNew] = useState(false);
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [client, setClient] = useState<Client>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [searching, setSearching] = useState(false);

  const slots = useLoad(
    async () => (date ? (await getSlots(complexId, date, minutes, space.spaceType)).filter((s) => s.availableSpaceIds.includes(space.id)) : []),
    [complexId, space.id, date, minutes],
  );
  const free = slots.data ?? [];
  const selected = free.some((s) => s.startTime === start) ? start : '';

  const search = async () => {
    if (!phone.trim()) return;
    setSearching(true);
    setError('');
    try {
      const [found] = await findClients(complexId, phone.trim());
      setClient(found);
      if (!found) setError("No hay un cliente con ese teléfono. Marcá 'Registrar como Cliente Nuevo'.");
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSearching(false);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selected) return setError('Elegí un horario libre.');
    if (fixed && !until) return setError('Indicá hasta qué fecha se repite el turno.');
    if (!client && !(isNew && phone.trim() && firstName.trim())) {
      return setError('Buscá un cliente o completá teléfono y nombre del nuevo.');
    }
    setBusy(true);
    setError('');
    let bookingClient = client;
    try {
      if (!bookingClient) {
        bookingClient = await addClient(complexId, {
          firstName: firstName.trim(), lastName: lastName.trim(), phone: phone.trim(), email: email.trim() || undefined,
        });
        // Si la reserva falla, el reintento usa el cliente ya creado.
        setClient(bookingClient);
        setIsNew(false);
      }
      const input = { spaceId: space.id, complexId, startTime: selected, durationMinutes: minutes, complexClientId: bookingClient.id };
      const created = fixed ? await createSeries(input, until) : [await createBooking(input)];
      let message = created.length > 1 ? `Se registraron ${created.length} turnos` : 'Reserva registrada con éxito';
      if (paid) {
        try {
          await setBookingPaid(created[0].id, true);
        } catch {
          message += ', pero no se pudo marcar el pago';
        }
      }
      onCreated(message);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
      slots.reload();
    }
  };

  return (
    <Box component="form" noValidate onSubmit={submit}>
      <Typography variant="h5" fontWeight={700}>Registrar Nueva Reserva</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Cancha: <strong>{space.name}</strong> — {money(space.price)} por hora
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth type="date" label="Fecha de la Reserva" value={date} onChange={(e) => setDate(e.target.value)} inputProps={{ min: toDateInput(new Date()) }} InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField select fullWidth label="Duración" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {DURATIONS.map(([value, label]) => (
              <MenuItem key={value} value={value}>{label}</MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField select fullWidth label="Horario" value={selected} onChange={(e) => setStart(e.target.value)} disabled={!free.length}
            helperText={slots.error || (!slots.loading && !free.length ? 'No hay horarios libres ese día' : ' ')}>
            {free.map((s) => (
              <MenuItem key={s.startTime} value={s.startTime}>
                {time(s.startTime)} a {time(s.endTime)}
                {s.startTime.slice(0, 10) !== date ? ` (${shortDate(s.startTime)})` : ''}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel control={<Checkbox checked={paid} onChange={(e) => setPaid(e.target.checked)} color="success" />} label="Cobrado / Pagado" />
          <FormControlLabel control={<Checkbox checked={fixed} onChange={(e) => setFixed(e.target.checked)} />} label="Turno fijo (se repite cada semana)" />
          {fixed && (
            <TextField size="small" type="date" label="Repetir hasta" value={until} onChange={(e) => setUntil(e.target.value)} inputProps={{ min: date }} InputLabelProps={{ shrink: true }} />
          )}
        </Grid>
        <Grid item xs={12}>
          <Alert severity="info">Monto por turno: <strong>{money((space.price * minutes) / 60)}</strong></Alert>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6" fontWeight={600}>Datos del Cliente</Typography>
          <FormControlLabel
            control={<Checkbox checked={isNew} onChange={(e) => (setIsNew(e.target.checked), setClient(undefined), setError(''))} />}
            label="Registrar como Cliente Nuevo"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label={isNew ? 'Teléfono Móvil' : 'Buscar por Teléfono'}
            helperText="Sin 0 y sin 15"
            value={phone}
            onChange={(e) => (setPhone(e.target.value), setClient(undefined))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isNew) {
                e.preventDefault();
                void search();
              }
            }}
            InputProps={{
              endAdornment: isNew ? undefined : (
                <InputAdornment position="end">
                  <IconButton aria-label="Buscar cliente" onClick={search} disabled={searching || !phone}>
                    {searching ? <CircularProgress size={20} /> : <SearchIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        {isNew ? (
          <>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Nombre" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Apellido" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="email" label="Email (opcional)" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Grid>
          </>
        ) : (
          <Grid item xs={12} sm={8}>
            <TextField fullWidth label="Cliente" value={client ? fullName(client) : ''} InputProps={{ readOnly: true }} />
          </Grid>
        )}
      </Grid>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Box display="flex" justifyContent="flex-end" mt={3} mb={6}>
        <Button type="submit" variant="contained" size="large" disabled={busy} startIcon={<CheckCircleOutlineIcon />}>
          {busy ? 'Registrando...' : 'Confirmar y Guardar Reserva'}
        </Button>
      </Box>
    </Box>
  );
}
