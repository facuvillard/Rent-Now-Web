import { useState } from 'react';
import { Alert, Button, Checkbox, DialogActions, DialogContent, FormControlLabel, Link, TextField, Typography } from '@mui/material';
import { cancelBooking, errorMessage, setBookingPaid, type Booking } from 'api';
import { money, shortDate, time } from 'utils/format';

interface Props {
  booking: Booking;
  onClose: () => void;
  /** Se llama cuando cambió algo en el servidor. */
  onChanged: (message: string) => void;
}

export default function BookingDetail({ booking, onClose, onChanged }: Props) {
  const [paid, setPaid] = useState(booking.paid);
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<unknown>, done: () => void) => {
    setBusy(true);
    setError('');
    try {
      await action();
      done();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const togglePaid = () =>
    run(
      () => setBookingPaid(booking.id, !paid),
      () => {
        setPaid(!paid);
        onChanged(paid ? 'Marcada como no pagada' : 'Marcada como pagada');
      },
    );

  return (
    <>
      <DialogContent>
        <Typography>{booking.spaceName}</Typography>
        <Typography>{shortDate(booking.startTime)}, de {time(booking.startTime)} a {time(booking.endTime)}</Typography>
        {booking.clientPhone && <Typography>Tel. <Link href={`tel:${booking.clientPhone}`}>{booking.clientPhone}</Link></Typography>}
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {booking.appBooking ? 'Reservó desde la web' : 'Cargada en el mostrador'}{booking.seriesId ? ' · turno fijo' : ''}
        </Typography>
        <Typography variant="h1" component="p" sx={{ mt: 1.5 }}>{money(booking.amount)}</Typography>
        <FormControlLabel control={<Checkbox checked={paid} disabled={busy} onChange={togglePaid} />} label="Pagado" />
        {cancelling && <TextField fullWidth label="Motivo (opcional)" value={reason} onChange={(e) => setReason(e.target.value)} sx={{ mt: 1 }} />}
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </DialogContent>
      {cancelling ? (
        <DialogActions>
          <Button onClick={() => setCancelling(false)}>No cancelar</Button>
          <Button
            variant="contained"
            color="error"
            disabled={busy}
            onClick={() => run(() => cancelBooking(booking.id, reason), () => (onChanged('Reserva cancelada'), onClose()))}
          >
            Confirmar cancelación
          </Button>
        </DialogActions>
      ) : (
        <DialogActions>
          <Button color="error" onClick={() => setCancelling(true)}>Cancelar reserva</Button>
          <Button variant="outlined" onClick={onClose}>Volver</Button>
        </DialogActions>
      )}
    </>
  );
}
