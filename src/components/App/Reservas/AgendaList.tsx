import { useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, IconButton, List, ListItemButton, Paper, Stack, Tab, Tabs, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { addDays, format } from 'date-fns';
import es from 'date-fns/locale/es';
import { getSlots, type Booking, type Space } from 'api';
import { useLoad } from 'components/utils/useLoad';
import { time, toDateInput } from 'utils/format';
import type { Pick } from './NewBookingDialog';
import { agendaRows } from './rows';

interface Props {
  complexId: string;
  spaces: Space[];
  date: string;
  /** undefined mientras se cargan los de la fecha elegida. */
  bookings: Booking[] | undefined;
  error: string;
  /** Cambia cuando hay que volver a pedir los horarios libres. */
  version: number;
  onDate: (date: string) => void;
  onBook: (pick: Pick) => void;
  onSelect: (booking: Booking) => void;
}

function dayLabel(date: string) {
  const day = new Date(`${date}T12:00`);
  const short = format(day, 'EEE d MMM', { locale: es });
  if (date === toDateInput(new Date())) return `Hoy, ${short}`;
  if (date === toDateInput(addDays(new Date(), 1))) return `Mañana, ${short}`;
  return short;
}

export default function AgendaList({ complexId, spaces, date, bookings, error, version, onDate, onBook, onSelect }: Props) {
  const [chosen, setChosen] = useState<string>();
  const space = spaces.find((s) => s.id === chosen) ?? spaces[0];
  const slots = useLoad(async () => ({ date, list: await getSlots(complexId, date) }), [complexId, date, version]);
  const free = slots.data?.date === date ? slots.data.list : undefined;
  const failed = error || slots.error;
  const rows = bookings && (free || slots.error) ? agendaRows(space, bookings, slots.error ? [] : free!) : undefined;
  const move = (days: number) => onDate(toDateInput(addDays(new Date(`${date}T12:00`), days)));

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <IconButton aria-label="Día anterior" onClick={() => move(-1)}><ChevronLeftIcon /></IconButton>
        {/* El selector del teléfono se abre tocando la fecha. */}
        <Box position="relative">
          <Typography fontWeight={700} py={1.5} px={2} sx={{ '&::first-letter': { textTransform: 'uppercase' } }}>{dayLabel(date)}</Typography>
          <Box
            component="input"
            type="date"
            aria-label="Fecha"
            value={date}
            onChange={(e) => e.target.value && onDate(e.target.value)}
            onClick={(e) => e.currentTarget.showPicker?.()}
            sx={{ position: 'absolute', inset: 0, width: '100%', opacity: 0 }}
          />
        </Box>
        <IconButton aria-label="Día siguiente" onClick={() => move(1)}><ChevronRightIcon /></IconButton>
      </Stack>

      <Tabs value={space.id} onChange={(_, id) => setChosen(id)} variant="scrollable" allowScrollButtonsMobile sx={{ mb: 1 }}>
        {spaces.map((s) => <Tab key={s.id} value={s.id} label={s.name} />)}
      </Tabs>

      {space.status !== 'Disponible' && <Alert severity="warning" sx={{ mb: 1 }}>Cancha en mantenimiento: no admite reservas nuevas.</Alert>}
      {failed && <Alert severity="error" sx={{ mb: 1 }}>{failed}</Alert>}
      {!rows && !failed && <Box textAlign="center" py={4}><CircularProgress aria-label="Cargando turnos" /></Box>}
      {rows && !rows.length && !failed && <Typography color="text.secondary" textAlign="center" py={4}>No hay turnos ni horarios libres.</Typography>}

      {!!rows?.length && (
        <Paper variant="outlined">
          <List disablePadding>
            {rows.map(({ start, end, booking }) => (
              <ListItemButton
                key={booking?.id ?? start}
                divider
                onClick={() => (booking ? onSelect(booking) : onBook({ spaceId: space.id, at: new Date(start).getTime() }))}
                sx={{ minHeight: 56, gap: 1.5 }}
              >
                <Box width={48} flexShrink={0}>
                  <Typography fontWeight={700}>{time(start)}</Typography>
                  <Typography variant="caption" color="text.secondary">{time(end)}</Typography>
                </Box>
                {booking ? (
                  <>
                    <Typography noWrap flexGrow={1} fontWeight={600}>{booking.clientName}</Typography>
                    <Chip size="small" color={booking.paid ? 'success' : 'error'} label={booking.paid ? 'Pagado' : 'Debe'} />
                  </>
                ) : (
                  <Typography flexGrow={1} color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                    <AddIcon fontSize="small" /> Libre
                  </Typography>
                )}
              </ListItemButton>
            ))}
          </List>
        </Paper>
      )}
      <Button fullWidth onClick={() => onDate(toDateInput(new Date()))} sx={{ mt: 1 }}>Ir a hoy</Button>
    </Box>
  );
}
