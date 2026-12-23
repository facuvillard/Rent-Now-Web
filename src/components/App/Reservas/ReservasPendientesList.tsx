import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, IconButton, Tooltip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import { getComplexBookings, setBookingStatus, type Booking, type BookingStatus } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { dateTime } from 'utils/format';
import { bookingColumns } from './columns';

/** Turnos a los que asistió sobre los que ya se jugaron (o debieron jugarse). */
export function attendance(all: Booking[], booking: Booking) {
  const same = (b: Booking) => (booking.clientId ? b.clientId === booking.clientId : !!booking.clientPhone && b.clientPhone === booking.clientPhone);
  const past = all.filter((b) => same(b) && (b.status === 'FINALIZADA' || b.status === 'SIN_CONCURRENCIA'));
  return past.length ? `${past.filter((b) => b.status === 'FINALIZADA').length} de ${past.length} turnos` : 'Sin turnos anteriores';
}

export default function ReservasPendientesList() {
  const { idComplejo } = useParams();
  const { data: all, loading, error, reload } = useLoad(() => getComplexBookings(idComplejo!), [idComplejo]);
  const [busy, setBusy] = useState(false);
  const alert = useAlert();

  const decide = async (booking: Booking, status: BookingStatus, reason: string, message: string) => {
    setBusy(true);
    try {
      await setBookingStatus(booking.id, status, reason);
      alert.success(message);
    } catch (e) {
      alert.fail(e);
    } finally {
      setBusy(false);
      reload();
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      <DataTable
        title="Reservas Pendientes de Aprobación"
        rows={all?.filter((b) => b.status === 'CREADA')}
        loading={loading && !all}
        error={error}
        empty="No hay reservas pendientes"
        rowKey={(b) => b.id}
        columns={[
          ...bookingColumns,
          { title: 'REGISTRADA', value: (b) => (b.history[0] ? dateTime(b.history[0].date) : '-') },
          { title: 'HISTORIAL ASISTENCIA', value: (b) => attendance(all ?? [], b) },
        ]}
        actions={(b) => (
          <>
            <Tooltip title="Confirmar Reserva">
              <IconButton color="success" disabled={busy} aria-label={`Confirmar reserva de ${b.clientName}`} onClick={() => decide(b, 'CONFIRMADA', '', '¡Reserva confirmada con éxito!')}>
                <CheckIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Rechazar / Cancelar Reserva">
              <IconButton color="error" disabled={busy} aria-label={`Rechazar reserva de ${b.clientName}`} onClick={() => decide(b, 'CANCELADA', 'El complejo rechazó la reserva.', 'Reserva rechazada y cancelada.')}>
                <ClearIcon />
              </IconButton>
            </Tooltip>
          </>
        )}
      />
      {alert.node}
    </Box>
  );
}
