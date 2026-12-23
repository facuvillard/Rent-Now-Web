import { useState, type FormEvent } from 'react';
import {
  Alert, Box, Button, Checkbox, Chip, FormControlLabel, Grid, MenuItem, Stack, Step, StepLabel, Stepper, TextField, Typography,
} from '@mui/material';
import { errorMessage, setBookingPaid, setBookingStatus, type Booking, type BookingStatus } from 'api';
import Modal from 'components/utils/Dialog/Dialog';
import { NEXT_STATUS, STATUS } from 'constants/status';
import { dateTime, money } from 'utils/format';

interface Props {
  booking: Booking | undefined;
  onClose: () => void;
  onSaved: () => void;
}

function Detail({ booking, onClose, onSaved }: Props & { booking: Booking }) {
  const [status, setStatus] = useState<BookingStatus>(booking.status);
  const [paid, setPaid] = useState(booking.paid);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const changed = status !== booking.status || paid !== booking.paid;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (status !== booking.status) await setBookingStatus(booking.id, status, reason);
      if (paid !== booking.paid) await setBookingPaid(booking.id, paid);
      onSaved();
      onClose();
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
      // El primer cambio pudo haberse aplicado.
      onSaved();
    }
  };

  const fields = [
    ['Espacio Deportivo', booking.spaceName],
    ['Cliente', booking.clientName],
    ['Inicio', dateTime(booking.startTime)],
    ['Fin', dateTime(booking.endTime)],
    ['Teléfono del Cliente', booking.clientPhone || '-'],
    ['Monto Total', money(booking.amount)],
  ];

  return (
    <Box component="form" onSubmit={submit}>
      <Grid container spacing={2}>
        {fields.map(([label, value]) => (
          <Grid item xs={12} sm={6} key={label}>
            <TextField fullWidth label={label} value={value} InputProps={{ readOnly: true }} />
          </Grid>
        ))}
        <Grid item xs={12} sm={6}>
          <TextField select fullWidth label="Estado" value={status} onChange={(e) => setStatus(e.target.value as BookingStatus)}>
            {[booking.status, ...NEXT_STATUS[booking.status]].map((s) => (
              <MenuItem key={s} value={s}>{STATUS[s].label}</MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControlLabel control={<Checkbox checked={paid} onChange={(e) => setPaid(e.target.checked)} color="success" />} label="PAGADO" />
          {booking.appBooking && <Chip label="ORIGEN APP" color="primary" size="small" />}
          {booking.seriesId && <Chip label="TURNO FIJO" size="small" sx={{ ml: 1 }} />}
        </Grid>
        {status === 'CANCELADA' && booking.status !== 'CANCELADA' && (
          <Grid item xs={12}>
            <TextField fullWidth label="Motivo de Cancelación" value={reason} onChange={(e) => setReason(e.target.value)} />
          </Grid>
        )}
        <Grid item xs={12}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>Historial de Estados</Typography>
          <Stepper orientation="vertical" activeStep={booking.history.length}>
            {booking.history.map((h) => (
              <Step key={h.date + h.status}>
                <StepLabel>
                  <strong>{STATUS[h.status].label}</strong> - {dateTime(h.date)}
                  {h.reason ? ` (${h.reason})` : ''}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Grid>
      </Grid>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
        <Button color="inherit" onClick={onClose}>Volver</Button>
        <Button type="submit" variant="contained" disabled={!changed || busy}>Guardar Cambios</Button>
      </Stack>
    </Box>
  );
}

export default function BookingDialog(props: Props) {
  return (
    <Modal title="Modificar Reserva" open={!!props.booking} setOpen={props.onClose} size="md">
      {props.booking && <Detail key={props.booking.id} {...props} booking={props.booking} />}
    </Modal>
  );
}
