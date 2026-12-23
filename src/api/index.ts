import { http, unwrap } from './client';
import type {
  AdminUserInput, Booking, BookingInput, BookingStatus, Client, ClientInput, Complex, ComplexInput, ContactInput, Dashboard,
  Notification, Occupancy, RankingEntry, Review, Session, Slot, Space, SpaceInput, User,
} from './types';

export * from './types';
export { ApiError, errorMessage } from './client';

const byId = (id: string) => ({ params: { path: { id } } });
const byComplex = (complexId: string) => ({ params: { path: { complexId } } });
type ComplexBody = Parameters<typeof http.POST<'/api/complexes', { body: never }>>[1]['body'];
const complexBody = (input: ComplexInput) => input as unknown as ComplexBody;

// Sesión
export const login = (email: string, password: string) =>
  unwrap<Session>(http.POST('/api/auth/login', { body: { email, password } }));
export const googleLogin = (idToken: string) => unwrap<Session>(http.POST('/api/auth/google', { body: { idToken } }));
export const forgotPassword = (email: string) => unwrap<unknown>(http.POST('/api/auth/password/forgot', { body: { email } }));
export const resetPassword = (token: string, password: string) =>
  unwrap<unknown>(http.POST('/api/auth/password/reset', { body: { token, password } }));
export const getMe = () => unwrap<User>(http.GET('/api/auth/me'));

// Contacto
export const sendContact = (body: ContactInput) => unwrap<unknown>(http.POST('/api/contact', { body }));
export const sendHelp = (subject: string, message: string) => unwrap<unknown>(http.POST('/api/help', { body: { subject, message } }));

// Fotos
export const uploadPhoto = async (file: File) => {
  const form = new FormData();
  form.append('file', file);
  const media = await unwrap<{ url: string }>(
    http.POST('/api/media', { body: form as unknown as { file: string }, bodySerializer: () => form }),
  );
  return media.url;
};

// Complejos
export const getMyComplexes = () => unwrap<Complex[]>(http.GET('/api/complexes/my-complexes'));
export const getAllComplexes = () => unwrap<Complex[]>(http.GET('/api/admin/complexes'));
export const getComplex = (id: string) => unwrap<Complex>(http.GET('/api/complexes/{id}', byId(id)));
export const createComplex = (input: ComplexInput) => unwrap<Complex>(http.POST('/api/complexes', { body: complexBody(input) }));
export const updateComplex = (id: string, input: ComplexInput) =>
  unwrap<Complex>(http.PATCH('/api/complexes/{id}', { ...byId(id), body: complexBody(input) }));
export const setComplexEnabled = (id: string, enabled: boolean) =>
  unwrap<Complex>(http.PATCH('/api/complexes/{id}/enabled', { ...byId(id), body: { enabled } }));
export const requestComplexDeletion = (id: string, reason: string) =>
  unwrap<unknown>(http.POST('/api/complexes/{id}/deletion-request', { ...byId(id), body: { reason } }));

// Espacios
export const getSpaces = (complexId: string) => unwrap<Space[]>(http.GET('/api/spaces/complex/{complexId}', byComplex(complexId)));
export const getSpace = (id: string) => unwrap<Space>(http.GET('/api/spaces/{id}', byId(id)));
export const createSpace = (body: SpaceInput) => unwrap<Space>(http.POST('/api/spaces', { body }));
export const updateSpace = (id: string, body: SpaceInput) => unwrap<Space>(http.PATCH('/api/spaces/{id}', { ...byId(id), body }));
export const deleteSpace = (id: string) => unwrap<unknown>(http.DELETE('/api/spaces/{id}', byId(id)));
export const getSlots = (complexId: string, date: string, durationMinutes: number, spaceType?: string) =>
  unwrap<Slot[]>(
    http.GET('/api/spaces/complex/{complexId}/slots', {
      params: { path: { complexId }, query: { date, durationMinutes, spaceType } },
    }),
  );

// Clientes del complejo
export const findClients = (id: string, phone: string) =>
  unwrap<Client[]>(http.GET('/api/complexes/{id}/clients', { params: { path: { id }, query: { phone } } }));
export const addClient = (id: string, body: ClientInput) =>
  unwrap<Client>(http.POST('/api/complexes/{id}/clients', { ...byId(id), body }));

// Reservas
export interface BookingFilters {
  from?: string;
  to?: string;
  status?: BookingStatus;
  spaceId?: string;
}
export const getComplexBookings = (complexId: string, query: BookingFilters = {}) =>
  unwrap<Booking[]>(http.GET('/api/bookings/complex/{complexId}', { params: { path: { complexId }, query } }));
export const createBooking = (body: BookingInput) => unwrap<Booking>(http.POST('/api/bookings', { body }));
export const createSeries = (booking: BookingInput, until: string) =>
  unwrap<Booking[]>(http.POST('/api/bookings/series', { body: { booking, until } }));
export const setBookingStatus = (id: string, status: BookingStatus, reason = '') =>
  unwrap<Booking>(http.PATCH('/api/bookings/{id}/status', { ...byId(id), body: { status, reason } }));
export const setBookingPaid = (id: string, paid: boolean) =>
  unwrap<Booking>(http.PATCH('/api/bookings/{id}/payment', { ...byId(id), body: { paid } }));

// Reportes y opiniones
export const getDashboard = (id: string, date: string) =>
  unwrap<Dashboard>(http.GET('/api/complexes/{id}/reports/dashboard', { params: { path: { id }, query: { date } } }));
export const getOccupancy = (id: string, from: string, to: string) =>
  unwrap<Occupancy>(http.GET('/api/complexes/{id}/reports/occupancy', { params: { path: { id }, query: { from, to } } }));
export const getRanking = (date: string) =>
  unwrap<RankingEntry[]>(http.GET('/api/admin/reports/ranking', { params: { query: { date } } }));
export const getReviews = (complexId: string) => unwrap<Review[]>(http.GET('/api/reviews/complex/{complexId}', byComplex(complexId)));

// Notificaciones
export const getNotifications = () => unwrap<Notification[]>(http.GET('/api/notifications'));
export const readNotification = (id: string) => unwrap<unknown>(http.PATCH('/api/notifications/{id}/read', byId(id)));

// Usuarios (solo ADMIN)
export const getUsers = () => unwrap<User[]>(http.GET('/api/users'));
export const createUser = (body: AdminUserInput) => unwrap<User>(http.POST('/api/users', { body }));
export const updateUser = (id: string, body: AdminUserInput) => unwrap<User>(http.PUT('/api/users/{id}', { ...byId(id), body }));
export const setUserEnabled = (id: string, enabled: boolean) =>
  unwrap<User>(http.PATCH('/api/users/{id}/enabled', { ...byId(id), body: { enabled } }));
export const deleteUser = (id: string) => unwrap<unknown>(http.DELETE('/api/users/{id}', byId(id)));
