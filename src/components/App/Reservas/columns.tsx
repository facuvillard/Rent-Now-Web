import type { Booking } from 'api';
import type { Column } from 'components/utils/DataTable/DataTable';
import { dateTime, time } from 'utils/format';

export const bookingColumns: Column<Booking>[] = [
  { title: 'ESPACIO', value: (b) => b.spaceName },
  { title: 'TURNO', value: (b) => `${dateTime(b.startTime)} - ${time(b.endTime)}` },
  { title: 'CLIENTE', value: (b) => b.clientName },
  { title: 'TELÉFONO', value: (b) => b.clientPhone || '-' },
];
