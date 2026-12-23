import type { components } from './generated/schema';

type S = components['schemas'];
/** La API siempre envía todos los campos; N marca los que pueden venir nulos. */
type Res<T, N extends keyof T = never> = { [K in Exclude<keyof T, N>]-?: NonNullable<T[K]> } & {
  [K in N]-?: NonNullable<T[K]> | null;
};

export type User = Res<S['UserResponse'], 'phone' | 'province' | 'city' | 'address' | 'birthDate'>;
export type Session = { token: string; user: User };
export type DaySchedule = Res<S['DaySchedule'], 'from' | 'to'>;
export type Weekday = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
export type Complex = Omit<
  Res<S['ComplexResponse'], 'phone' | 'province' | 'city' | 'neighborhood' | 'street' | 'number' | 'latitude' | 'longitude'>,
  'schedules'
> & { schedules: Partial<Record<Weekday, DaySchedule>> };
export type Space = Res<S['SpaceResponse']>;
export type Slot = Res<S['Slot']>;
export type BookingStatus = NonNullable<S['Response']['status']>;
export type Booking = Res<S['Response'], 'clientId' | 'clientPhone' | 'clientEmail' | 'seriesId'>;
export type AdminUserInput = S['AdminUser'];
export type Role = User['role'];
export type ComplexInput = Omit<S['ComplexInput'], 'schedules'> & { schedules?: Partial<Record<Weekday, DaySchedule>> };
export type SpaceInput = S['SpaceInput'];
export type BookingInput = S['Create'];
