import { useState } from 'react';
import { Alert, Box, Button, Checkbox, FormControlLabel, Stack, TextField, Typography } from '@mui/material';
import { cancelBooking, errorMessage, setBookingPaid, type Booking } from 'api';
import { dateTime, money, time } from 'utils/format';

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

  const rows = [
    ['Cancha', booking.spaceName],
    ['Turno', `${dateTime(booking.startTime)} a ${time(booking.endTime)}`],
    ['Nombre', booking.clientName],
    ['Teléfono', booking.clientPhone || '-'],
    ['Monto', money(booking.amount)],
    ['Origen', `${booking.appBooking ? 'App' : 'Mostrador'}${booking.seriesId ? ' · turno fijo' : ''}`],
  ];

  return (
    <Box>
      {rows.map(([label, value]) => (
        <Typography key={label}><strong>{label}:</strong> {value}</Typography>
      ))}
      <FormControlLabel control={<Checkbox checked={paid} disabled={busy} onChange={togglePaid} />} label="Pagado" />
      {cancelling && (
        <TextField fullWidth label="Motivo (opcional)" value={reason} onChange={(e) => setReason(e.target.value)} sx={{ mt: 1 }} />
      )}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Stack className="dialog-actions" direction="row" spacing={2} justifyContent="flex-end" mt={2}>
        <Button color="inherit" onClick={onClose}>Volver</Button>
        {cancelling ? (
          <Button
            variant="contained"
            color="error"
            disabled={busy}
            onClick={() => run(() => cancelBooking(booking.id, reason), () => (onChanged('Reserva cancelada'), onClose()))}
          >
            Confirmar cancelación
          </Button>
        ) : (
          <Button color="error" onClick={() => setCancelling(true)}>Cancelar reserva</Button>
        )}
      </Stack>
    </Box>
  );
}
