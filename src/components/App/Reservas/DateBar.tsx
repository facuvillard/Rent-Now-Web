import { Box, Button, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { addDays, format } from 'date-fns';
import es from 'date-fns/locale/es';
import { toDateInput } from 'utils/format';

const midday = (date: string) => new Date(`${date}T12:00`);

function dayLabel(date: string) {
  const short = format(midday(date), 'EEE d MMM', { locale: es });
  if (date === toDateInput(new Date())) return `Hoy, ${short}`;
  if (date === toDateInput(addDays(new Date(), 1))) return `Mañana, ${short}`;
  return short[0].toUpperCase() + short.slice(1);
}

export default function DateBar({ date, onDate }: { date: string; onDate: (date: string) => void }) {
  const today = toDateInput(new Date());
  const move = (days: number) => onDate(toDateInput(addDays(midday(date), days)));
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <IconButton aria-label="Día anterior" onClick={() => move(-1)} edge="start"><ChevronLeftIcon /></IconButton>
      {/* El selector de fecha se abre tocando el día. */}
      <Box sx={{ position: 'relative' }}>
        <Button variant="outlined" tabIndex={-1} sx={{ minWidth: 176 }}>{dayLabel(date)}</Button>
        <Box
          component="input"
          type="date"
          aria-label="Fecha"
          value={date}
          onChange={(e) => e.target.value && onDate(e.target.value)}
          onClick={(e) => e.currentTarget.showPicker?.()}
          sx={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer' }}
        />
      </Box>
      <IconButton aria-label="Día siguiente" onClick={() => move(1)}><ChevronRightIcon /></IconButton>
      {date !== today && <Button onClick={() => onDate(today)}>Hoy</Button>}
    </Box>
  );
}
