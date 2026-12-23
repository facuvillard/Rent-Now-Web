import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Box, Button, Tab, Tabs, Typography } from '@mui/material';
import { errorMessage, getDayBookings, getSlots, getSpaces, type Booking, type Slot } from 'api';
import Modal from 'components/utils/Dialog/Dialog';
import Loading from 'components/utils/Loading';
import PageHeader from 'components/utils/PageHeader';
import { useIsPhone } from 'components/utils/useIsPhone';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { toDateInput } from 'utils/format';
import AgendaGrid from './AgendaGrid';
import BookingDetail from './BookingDetail';
import DateBar from './DateBar';
import NewBookingDialog, { type Pick } from './NewBookingDialog';

/** Si solo fallan los horarios libres, los turnos se muestran igual. */
async function loadDay(complexId: string, date: string) {
  const free = getSlots(complexId, date).then(
    (slots) => ({ slots, warning: '' }),
    (e) => ({ slots: [] as Slot[], warning: errorMessage(e) }),
  );
  return { date, bookings: await getDayBookings(complexId, date), ...(await free) };
}

export default function Agenda() {
  const idComplejo = useParams().idComplejo!;
  const [date, setDate] = useState(() => toDateInput(new Date()));
  const [tab, setTab] = useState<string>();
  const [pick, setPick] = useState<Pick>();
  const [selected, setSelected] = useState<Booking>();
  const venue = useLoad(() => getSpaces(idComplejo), [idComplejo]);
  const day = useLoad(() => loadDay(idComplejo, date), [idComplejo, date]);
  const alert = useAlert();
  const phone = useIsPhone();

  if (!venue.data) return <Loading error={venue.error} />;
  const spaces = venue.data;
  if (!spaces.length) {
    return (
      <>
        <PageHeader title="Agenda" />
        <Typography sx={{ mb: 2 }}>Cargá tu primera cancha para empezar a tomar reservas.</Typography>
        <Button variant="contained" component={Link} to={`/app/complejos/${idComplejo}/espacios/registrar`}>Cargar una cancha</Button>
      </>
    );
  }

  const bookable = spaces.filter((s) => s.status === 'Disponible');
  const space = spaces.find((s) => s.id === tab) ?? spaces[0];
  // Mientras carga otro día no se muestran los turnos del anterior.
  const current = !day.error && day.data?.date === date ? day.data : undefined;

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        {!phone && <Typography variant="h1">Agenda</Typography>}
        <DateBar date={date} onDate={setDate} />
        {!phone && <Button variant="contained" disabled={!bookable.length} onClick={() => setPick({})} sx={{ ml: 'auto' }}>Nueva reserva</Button>}
      </Box>
      {phone && spaces.length > 1 && (
        <Tabs value={space.id} onChange={(_, id) => setTab(id)} variant="scrollable" allowScrollButtonsMobile sx={{ mb: 2 }}>
          {spaces.map((s) => <Tab key={s.id} value={s.id} label={s.name} />)}
        </Tabs>
      )}
      {phone && space.status !== 'Disponible' && <Alert severity="warning" sx={{ mb: 2 }}>Cancha en mantenimiento: no admite reservas nuevas.</Alert>}
      {current?.warning && <Alert severity="error" sx={{ mb: 2 }}>{current.warning}</Alert>}
      {current ? (
        <AgendaGrid spaces={phone ? [space] : spaces} bookings={current.bookings} slots={current.slots} onBook={setPick} onSelect={setSelected} />
      ) : (
        <Loading error={day.error} />
      )}
      <Modal title="Nueva reserva" form open={!!pick} onClose={() => setPick(undefined)}>
        {pick && (
          <NewBookingDialog
            complexId={idComplejo}
            spaces={bookable}
            date={date}
            pick={pick}
            onCancel={() => setPick(undefined)}
            onCreated={(message) => {
              setPick(undefined);
              alert.success(message);
              day.reload();
            }}
          />
        )}
      </Modal>
      <Modal title={selected?.clientName ?? ''} open={!!selected} onClose={() => setSelected(undefined)}>
        {selected && (
          <BookingDetail
            key={selected.id}
            booking={selected}
            onClose={() => setSelected(undefined)}
            onChanged={(message) => {
              alert.success(message);
              day.reload();
            }}
          />
        )}
      </Modal>
      {alert.node}
    </>
  );
}
