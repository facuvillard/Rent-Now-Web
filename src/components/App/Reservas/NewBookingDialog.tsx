import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Checkbox, FormControlLabel, Grid, MenuItem, Stack, TextField } from '@mui/material';
import { createBooking, createSeries, errorMessage, getSlots, setBookingPaid, type Space } from 'api';
import { useLoad } from 'components/utils/useLoad';
import { money, shortDate, time } from 'utils/format';

export interface Pick {
  spaceId?: string;
  /** Momento tocado en la agenda (milisegundos): se elige el turno que lo contiene. */
  at?: number;
}

interface Props {
  complexId: string;
  spaces: Space[];
  date: string;
  pick: Pick;
  onCancel: () => void;
  onCreated: (message: string) => void;
}

/** Reserva de mostrador: los horarios libres los calcula la API. */
export default function NewBookingDialog({ complexId, spaces, date, pick, onCancel, onCreated }: Props) {
  const [spaceId, setSpaceId] = useState(pick.spaceId ?? spaces[0].id);
  const [start, setStart] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [paid, setPaid] = useState(false);
  const [weekly, setWeekly] = useState(false);
  const [until, setUntil] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const space = spaces.find((s) => s.id === spaceId)!;

  const slots = useLoad(() => getSlots(complexId, date), [complexId, date]);
  const free = (slots.data ?? []).filter((s) => s.availableSpaceIds.includes(spaceId));
  // Varios turnos pueden contener el momento tocado: vale el que empieza más cerca.
  const touched = pick.at
    ? free.filter((s) => new Date(s.startTime).getTime() <= pick.at! && pick.at! < new Date(s.endTime).getTime()).at(-1)
    : undefined;
  const selected = (free.find((s) => s.startTime === start) ?? touched)?.startTime ?? '';

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selected) return setError('Elegí un horario libre.');
    if (!name.trim()) return setError('Escribí el nombre de quien reserva.');
    if (weekly && !until) return setError('Indicá hasta qué fecha se repite el turno.');
    setBusy(true);
    setError('');
    try {
      const input = { spaceId, startTime: selected, clientName: name.trim(), clientPhone: phone.trim() || undefined };
      const created = weekly ? await createSeries(input, until) : [await createBooking(input)];
      let message = created.length > 1 ? `Se registraron ${created.length} turnos` : 'Reserva registrada';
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
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField select fullWidth label="Cancha" value={spaceId} onChange={(e) => (setSpaceId(e.target.value), setStart(''))}>
            {spaces.map((s) => (
              <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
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
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Teléfono" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel control={<Checkbox checked={paid} onChange={(e) => setPaid(e.target.checked)} />} label="Pagado" />
          <FormControlLabel control={<Checkbox checked={weekly} onChange={(e) => setWeekly(e.target.checked)} />} label="Turno fijo (cada semana)" />
          {weekly && (
            <TextField size="small" type="date" label="Repetir hasta" value={until} onChange={(e) => setUntil(e.target.value)} inputProps={{ min: date }} InputLabelProps={{ shrink: true }} />
          )}
        </Grid>
      </Grid>
      <Alert severity="info" sx={{ mt: 1 }}>
        Monto por turno: <strong>{money((space.price * space.turnMinutes) / 60)}</strong>
      </Alert>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Stack className="dialog-actions" direction="row" spacing={2} justifyContent="flex-end" mt={2}>
        <Button color="inherit" onClick={onCancel}>Volver</Button>
        <Button type="submit" variant="contained" disabled={busy}>Reservar</Button>
      </Stack>
    </Box>
  );
}
