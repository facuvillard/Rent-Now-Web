import { format } from 'date-fns';

export const toDateInput = (date: Date) => format(date, 'yyyy-MM-dd');
export const time = (value: string) => format(new Date(value), 'HH:mm');
export const shortDate = (value: string) => format(new Date(value), 'dd/MM/yyyy');
export const dateTime = (value: string) => format(new Date(value), 'dd/MM/yyyy HH:mm');
export const money = (value: number) => `$${value.toLocaleString('es-AR')}`;
export const fullName = (p: { firstName: string; lastName: string | null }) => [p.firstName, p.lastName].filter(Boolean).join(' ');
export const address = (c: { street: string | null; number: string | null; neighborhood?: string | null; city: string | null }) =>
  [[c.street, c.number].filter(Boolean).join(' '), c.neighborhood, c.city].filter(Boolean).join(', ');
