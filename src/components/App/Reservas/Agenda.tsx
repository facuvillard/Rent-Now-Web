import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { addDays, format, getDay, parse, startOfWeek } from 'date-fns';
import es from 'date-fns/locale/es';
import { Alert, Box, Button, IconButton, Stack, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { getComplex, getDayBookings, getSpaces, type Booking } from 'api';
import Modal from 'components/utils/Dialog/Dialog';
import Loading from 'components/utils/Loading';
import { useIsPhone } from 'components/utils/useIsPhone';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { toDateInput } from 'utils/format';
import AgendaList from './AgendaList';
import BookingDetail from './BookingDetail';
import NewBookingDialog, { type Pick } from './NewBookingDialog';
import { dayWindow } from './shift';

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales: { es },
});

/** Un día, una columna por cancha. */
export default function Agenda() {
  const { idComplejo } = useParams();
  const [date, setDate] = useState(() => toDateInput(new Date()));
  const [pick, setPick] = useState<Pick>();
  const [selected, setSelected] = useState<Booking>();
  const venue = useLoad(() => Promise.all([getComplex(idComplejo!), getSpaces(idComplejo!)]), [idComplejo]);
  const bookings = useLoad(async () => ({ date, list: await getDayBookings(idComplejo!, date) }), [idComplejo, date]);
  const alert = useAlert();
  const phone = useIsPhone();
  const [version, setVersion] = useState(0);
  const refresh = () => {
    bookings.reload();
    setVersion((v) => v + 1);
  };

  if (!venue.data) return <Loading error={venue.error} />;
  const [complex, spaces] = venue.data;
  if (!spaces.length) {
    return (
      <Alert severity="warning" action={<Button color="inherit" component={Link} to={`/app/complejos/${idComplejo}/espacios/registrar`}>Cargar cancha</Button>}>
        Para usar la agenda cargá al menos una cancha.
      </Alert>
    );
  }

  const bookable = spaces.filter((s) => s.status === 'Disponible');
  const { offset, min, max, shift } = dayWindow(complex, date);
  const label = (d: Date) => format(new Date(d.getTime() + offset * 3_600_000), 'HH:mm');
  const move = (days: number) => setDate(toDateInput(addDays(new Date(`${date}T12:00`), days)));
  // Mientras carga otro día no se muestran los turnos del anterior.
  const events = (bookings.data?.date === date ? bookings.data.list : []).map((booking) => ({
    title: `${booking.clientName}${booking.paid ? ' · pagado' : ''}`,
    start: shift(booking.startTime),
    end: shift(booking.endTime),
    resourceId: booking.spaceId,
    booking,
  }));

  const current = bookings.data?.date === date ? bookings.data.list : undefined;

  return (
    <Box sx={{ pb: phone ? 0 : 4 }}>
      {phone ? (
        <AgendaList
          complexId={idComplejo!}
          spaces={spaces}
          date={date}
          bookings={bookings.error ? undefined : current}
          error={bookings.error}
          version={version}
          onDate={setDate}
          onBook={setPick}
          onSelect={setSelected}
        />
      ) : (
        <>
      <Stack direction="row" alignItems="center" spacing={1} mb={2} flexWrap="wrap" useFlexGap>
        <IconButton aria-label="Día anterior" onClick={() => move(-1)}><ChevronLeftIcon /></IconButton>
        <TextField size="small" type="date" label="Fecha" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} InputLabelProps={{ shrink: true }} />
        <IconButton aria-label="Día siguiente" onClick={() => move(1)}><ChevronRightIcon /></IconButton>
        <Button onClick={() => setDate(toDateInput(new Date()))}>Hoy</Button>
        <Box flexGrow={1} />
        <Button variant="contained" startIcon={<AddIcon />} disabled={!bookable.length} onClick={() => setPick({})}>Nueva reserva</Button>
      </Stack>
      {bookings.error && <Alert severity="error" sx={{ mb: 2 }}>{bookings.error}</Alert>}
      <Box sx={{ overflowX: 'auto', bgcolor: 'background.paper', p: 1, borderRadius: 2 }}>
        <Box sx={{ height: 650, minWidth: 80 + spaces.length * 160, '& .rbc-allday-cell': { display: 'none' } }}>
          <Calendar
            culture="es"
            localizer={localizer}
            date={new Date(`${date}T12:00`)}
            onNavigate={() => {}}
            view="day"
            onView={() => {}}
            views={['day']}
            toolbar={false}
            resources={spaces.map((s) => ({ id: s.id, title: s.name }))}
            events={events}
            min={min}
            max={max}
            step={30}
            timeslots={2}
            selectable
            longPressThreshold={10}
            onSelectSlot={({ start, resourceId }) => {
              if (bookable.some((s) => s.id === resourceId)) setPick({ spaceId: resourceId as string, at: start.getTime() + offset * 3_600_000 });
              else alert.warn('Esa cancha está en mantenimiento');
            }}
            onSelectEvent={(event) => setSelected(event.booking)}
            formats={{
              timeGutterFormat: label,
              eventTimeRangeFormat: ({ start, end }) => `${label(start)} - ${label(end)}`,
              selectRangeFormat: ({ start }) => label(start),
            }}
          />
        </Box>
      </Box>
        </>
      )}
      <Modal title="Nueva reserva" open={!!pick} setOpen={() => setPick(undefined)} size="sm">
        {pick && (
          <NewBookingDialog
            complexId={idComplejo!}
            spaces={bookable}
            date={date}
            pick={pick}
            onCancel={() => setPick(undefined)}
            onCreated={(message) => {
              setPick(undefined);
              alert.success(message);
              refresh();
            }}
          />
        )}
      </Modal>
      <Modal title="Reserva" open={!!selected} setOpen={() => setSelected(undefined)}>
        {selected && (
          <BookingDetail
            key={selected.id}
            booking={selected}
            onClose={() => setSelected(undefined)}
            onChanged={(message) => {
              alert.success(message);
              refresh();
            }}
          />
        )}
      </Modal>
      {alert.node}
    </Box>
  );
}
