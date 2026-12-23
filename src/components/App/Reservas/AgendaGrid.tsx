import { Fragment } from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import type { Booking, Slot, Space } from 'api';
import { time } from 'utils/format';
import type { Pick } from './NewBookingDialog';
import { agendaRows } from './rows';

interface Props {
  /** Una columna por cancha. */
  spaces: Space[];
  bookings: Booking[];
  slots: Slot[];
  onBook: (pick: Pick) => void;
  onSelect: (booking: Booking) => void;
}

/** Una fila por horario de comienzo; un turno ocupa todas las filas que empiezan mientras dura. */
export default function AgendaGrid({ spaces, bookings, slots, onBook, onSelect }: Props) {
  const columns = spaces.map((space) => ({ space, rows: agendaRows(space, bookings, slots) }));
  const starts = [...new Set(columns.flatMap((c) => c.rows.map((r) => r.start)))].sort();
  if (!starts.length) return <Typography sx={{ color: 'text.secondary', py: 4, textAlign: 'center' }}>No hay turnos ni horarios libres.</Typography>;

  const header = spaces.length > 1;
  const first = header ? 2 : 1;
  const cell = { minHeight: 52, px: 1.5, py: 0.75, borderRadius: 1, justifyContent: 'flex-start', textAlign: 'left', fontSize: '1rem', '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main' } } as const;

  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Box sx={{ display: 'grid', gap: 0.75, gridTemplateColumns: `52px repeat(${spaces.length}, minmax(${header ? 168 : 0}px, 1fr))` }}>
        {starts.map((start, i) => (
          <Typography key={start} sx={{ gridColumn: 1, gridRow: i + first, pt: 1.75, fontWeight: 700, lineHeight: 1.5, fontVariantNumeric: 'tabular-nums', position: 'sticky', left: 0, bgcolor: 'background.default', zIndex: 1 }}>
            {time(start)}
          </Typography>
        ))}
        {columns.map(({ space, rows }, column) => (
          <Fragment key={space.id}>
            {header && (
              <Box sx={{ gridColumn: column + 2, gridRow: 1, pb: 0.5 }}>
                <Typography variant="h3" component="h2" noWrap>{space.name}</Typography>
                {space.status !== 'Disponible' && <Typography variant="body2" sx={{ color: 'warning.main' }}>En mantenimiento</Typography>}
              </Box>
            )}
            {rows.map(({ start, end, booking }) => {
              const from = starts.indexOf(start);
              const place = { gridColumn: column + 2, gridRow: `${from + first} / span ${booking ? starts.filter((s) => s >= start && s < end).length : 1}` };
              return booking ? (
                <ButtonBase key={booking.id} onClick={() => onSelect(booking)} sx={{ ...cell, ...place, gap: 1, alignItems: 'flex-start', bgcolor: 'secondary.light', borderLeft: '4px solid', borderColor: 'secondary.main', '&:hover': { boxShadow: 'inset 0 0 0 1px', color: 'text.primary' } }}>
                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Typography noWrap sx={{ fontWeight: 700, lineHeight: 1.3 }}>{booking.clientName}</Typography>
                    <Typography variant="body2" sx={{ lineHeight: 1.3 }}>{time(start)} a {time(end)}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: booking.paid ? 'success.main' : 'error.main' }}>{booking.paid ? 'Pagado' : 'Debe'}</Typography>
                </ButtonBase>
              ) : (
                <ButtonBase
                  key={start}
                  aria-label={`${time(start)} Libre, ${space.name}`}
                  onClick={() => onBook({ spaceId: space.id, at: new Date(start).getTime() })}
                  sx={{ ...cell, ...place, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'text.primary' } }}
                >
                  Libre
                </ButtonBase>
              );
            })}
          </Fragment>
        ))}
      </Box>
    </Box>
  );
}
