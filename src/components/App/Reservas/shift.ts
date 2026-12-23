import type { Complex, Weekday } from 'api';
import { WEEKDAYS } from 'constants/days';

/**
 * El calendario no dibuja más allá de la medianoche. Si el complejo cierra después, toda la agenda se
 * corre `offset` horas hacia atrás y las etiquetas se vuelven a sumar.
 */
export function dayWindow(complex: Complex, date: string) {
  const day: Weekday = WEEKDAYS[(new Date(`${date}T12:00`).getDay() + 6) % 7];
  const schedule = complex.schedules[day];
  const open = schedule?.open && schedule.from ? schedule.from : '08:00';
  const close = schedule?.open && schedule.to ? schedule.to : '23:00';
  const overnight = close <= open;
  const [closeHour, closeMinute] = close.split(':').map(Number);
  const offset = overnight ? closeHour + (closeMinute ? 1 : 0) : 0;

  const at = (clock: string) => new Date(`${date}T${clock}`);
  const shift = (value: string) => new Date(new Date(value).getTime() - offset * 3_600_000);
  const min = new Date(at(open).getTime() - offset * 3_600_000);
  const max = overnight ? at('23:59') : at(close);
  return { offset, min, max, shift };
}
