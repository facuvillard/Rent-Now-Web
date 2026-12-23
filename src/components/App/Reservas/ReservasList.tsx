import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Chip, IconButton, TextField, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { endOfMonth, format, parse } from 'date-fns';
import { getComplexBookings, type Booking } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import { useLoad } from 'components/utils/useLoad';
import { STATUS } from 'constants/status';
import { money, toDateInput } from 'utils/format';
import BookingDialog from './BookingDialog';
import { bookingColumns } from './columns';
import StatusChip from './StatusChip';

export default function ReservasList() {
  const { idComplejo } = useParams();
  const [month, setMonth] = useState(() => format(new Date(), 'yyyy-MM'));
  const [selected, setSelected] = useState<Booking>();
  const { data, loading, error, reload } = useLoad(() => {
    const first = parse(month, 'yyyy-MM', new Date());
    return getComplexBookings(idComplejo!, { from: toDateInput(first), to: toDateInput(endOfMonth(first)) });
  }, [idComplejo, month]);

  return (
    <Box sx={{ py: 2 }}>
      <TextField type="month" label="Mes y Año" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ mb: 3 }} />
      <DataTable
        title="Historial de Reservas"
        rows={data}
        loading={loading}
        error={error}
        rowKey={(b) => b.id}
        columns={[
          ...bookingColumns,
          { title: 'ESTADO', value: (b) => STATUS[b.status].label, render: (b) => <StatusChip status={b.status} /> },
          { title: 'MONTO', value: (b) => `${money(b.amount)}${b.paid ? ' (pagado)' : ''}` },
          { title: 'CANAL', value: (b) => (b.appBooking ? 'APP' : 'WEB'), render: (b) => <Chip size="small" label={b.appBooking ? 'APP' : 'WEB'} variant={b.appBooking ? 'filled' : 'outlined'} /> },
        ]}
        actions={(b) => (
          <Tooltip title="Modificar Reserva">
            <IconButton size="small" aria-label={`Modificar reserva de ${b.clientName}`} onClick={() => setSelected(b)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      />
      <BookingDialog booking={selected} onClose={() => setSelected(undefined)} onSaved={reload} />
    </Box>
  );
}
