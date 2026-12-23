import type { Booking, Slot, Space } from 'api';

export type Row = { start: string; end: string; booking?: Booking };

/** Turnos de la cancha y comienzos libres que no se pisan con ninguno, en orden horario. */
export function agendaRows(space: Space, bookings: Booking[], slots: Slot[]): Row[] {
  const taken: Row[] = bookings
    .filter((b) => b.spaceId === space.id)
    .map((b) => ({ start: b.startTime, end: b.endTime, booking: b }));
  const free: Row[] =
    space.status === 'Disponible'
      ? slots
          .filter((s) => s.availableSpaceIds.includes(space.id))
          .filter((s) => !taken.some((t) => s.startTime < t.end && t.start < s.endTime))
          .map((s) => ({ start: s.startTime, end: s.endTime }))
      : [];
  return [...taken, ...free].sort((a, b) => a.start.localeCompare(b.start));
}
