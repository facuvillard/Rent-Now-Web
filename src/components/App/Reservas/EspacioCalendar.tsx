import { useState } from 'react';
import { Calendar, dateFnsLocalizer, type View } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { addDays, endOfMonth, format, getDay, parse, startOfMonth, startOfWeek } from 'date-fns';
import es from 'date-fns/locale/es';
import { Box, Stack } from '@mui/material';
import { getComplexBookings, type Booking, type Space } from 'api';
import Loading from 'components/utils/Loading';
import { useLoad } from 'components/utils/useLoad';
import { STATUS } from 'constants/status';
import { toDateInput } from 'utils/format';
import BookingDialog from './BookingDialog';

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales: { es },
});

const clock = (date: Date) => format(date, 'HH:mm');

export default function EspacioCalendar({ complexId, space }: { complexId: string; space: Space }) {
  const [date, setDate] = useState(() => new Date());
  const [view, setView] = useState<View>('day');
  const [selected, setSelected] = useState<Booking>();
  const month = format(date, 'yyyy-MM');
  const { data, error, reload } = useLoad(
    () =>
      getComplexBookings(complexId, {
        spaceId: space.id,
        from: toDateInput(addDays(startOfMonth(date), -7)),
        to: toDateInput(addDays(endOfMonth(date), 7)),
      }),
    [complexId, space.id, month],
  );

  // Las canceladas no ocupan el horario: se ven en el historial.
  const events = (data ?? [])
    .filter((b) => b.status !== 'CANCELADA')
    .map((b) => ({ title: `${b.clientName} (${STATUS[b.status].label}${b.paid ? ' • $' : ''})`, start: new Date(b.startTime), end: new Date(b.endTime), booking: b }));

  return (
    <Box>
      {error && <Loading error={error} />}
      <Box sx={{ height: 650, bgcolor: 'background.paper', p: 2, borderRadius: 2 }}>
        <Calendar
          popup
          culture="es"
          localizer={localizer}
          date={date}
          onNavigate={setDate}
          view={view}
          onView={setView}
          views={['month', 'week', 'day', 'agenda']}
          messages={{ today: 'Hoy', previous: 'Anterior', next: 'Siguiente', month: 'Mes', week: 'Semana', agenda: 'Agenda', day: 'Día' }}
          events={events}
          showMultiDayTimes
          step={30}
          timeslots={2}
          scrollToTime={new Date(1970, 0, 1, 8)}
          onSelectEvent={(event) => setSelected(event.booking)}
          eventPropGetter={(event) => ({ style: { backgroundColor: STATUS[event.booking.status].color, color: '#fff' } })}
          formats={{ timeGutterFormat: clock, eventTimeRangeFormat: ({ start, end }) => `${clock(start)} - ${clock(end)}` }}
        />
      </Box>
      <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={2} mt={2} mb={6}>
        {Object.values(STATUS).map((s) => (
          <Box key={s.label} display="flex" alignItems="center" gap={0.5} fontSize={13}>
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: s.color }} />
            {s.label}
          </Box>
        ))}
      </Stack>
      <BookingDialog booking={selected} onClose={() => setSelected(undefined)} onSaved={reload} />
    </Box>
  );
}
