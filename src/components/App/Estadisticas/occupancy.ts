import type { Occupancy, Space } from 'api';
import { DAY_NAMES, WEEKDAYS } from 'constants/days';

export const BANDS = [
  { name: 'Mañana', from: 5, to: 13 },
  { name: 'Siesta', from: 13, to: 16 },
  { name: 'Tarde', from: 16, to: 19 },
  { name: 'Noche', from: 19, to: 29 },
];

const typeOf = (spaces: Space[], id: string) => spaces.find((s) => s.id === id)?.spaceType ?? 'Espacios dados de baja';

/** Reservas por tipo de espacio y día de la semana. */
export function byDay({ cells }: Occupancy, spaces: Space[]) {
  const types = [...new Set(cells.map((c) => typeOf(spaces, c.spaceId)))].sort();
  return types.map((type) => ({
    id: type,
    data: WEEKDAYS.map((day) => ({
      x: DAY_NAMES[day],
      y: cells.filter((c) => c.day === day && typeOf(spaces, c.spaceId) === type).reduce((sum, c) => sum + c.bookings, 0),
    })),
  }));
}

/** Para un día, reservas por franja horaria. La madrugada cuenta como noche. */
export function byBand({ cells }: Occupancy, spaces: Space[], dayName: string) {
  const day = cells.filter((c) => DAY_NAMES[c.day as keyof typeof DAY_NAMES] === dayName);
  return BANDS.map((band) => {
    const row: Record<string, string | number> = { franja: band.name };
    for (const cell of day) {
      const hour = cell.hour < 5 ? cell.hour + 24 : cell.hour;
      if (hour >= band.from && hour < band.to) {
        const type = typeOf(spaces, cell.spaceId);
        row[type] = Number(row[type] ?? 0) + cell.bookings;
      }
    }
    return row;
  });
}
