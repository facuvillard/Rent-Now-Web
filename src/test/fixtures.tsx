import { http, HttpResponse } from 'msw';
import { API, server } from './server';
import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AuthProvider from 'auth/AuthProvider';
import type { Booking, Complex, Space, User } from 'api';

export const user: User = {
  id: 'u1', email: 'ana@test.com', firstName: 'Ana', lastName: 'Pérez', role: 'OWNER', phone: '351', province: 'Córdoba',
  city: 'Córdoba', address: null, birthDate: '2000-01-01', enabled: true,
};
export const complex: Complex = {
  id: 'c1', name: 'El Potrero', phone: '3511234567', province: 'Córdoba', city: 'Córdoba', neighborhood: null,
  street: 'Colón', number: '10', photos: [], schedules: {}, enabled: true, spaceTypes: ['Cancha Paddle'], latitude: null, longitude: null,
};
export const space: Space = {
  id: 's1', complexId: 'c1', name: 'Cancha 1', spaceType: 'Cancha Paddle', price: 1000, turnMinutes: 90,
  status: 'Disponible', photos: [],
};
export const booking: Booking = {
  id: 'b1', complexId: 'c1', complexName: 'El Potrero', spaceId: 's1', spaceName: 'Cancha 1', spaceType: 'Cancha Paddle',
  clientId: 'u1', clientName: 'Ana Pérez', clientPhone: null, clientEmail: null, startTime: '2099-01-10T20:00:00',
  endTime: '2099-01-10T21:30:00', bookingDate: '2099-01-10', durationMinutes: 90, amount: 1500, paid: false,
  status: 'CONFIRMADA', appBooking: true, seriesId: null, cancellableUntil: '2099-01-10T18:00:00',
};

export function signIn(value: User = user) {
  localStorage.setItem('token', 't');
  localStorage.setItem('user', JSON.stringify(value));
  server.use(http.get(`${API}/auth/me`, () => HttpResponse.json(value)));
}

export function renderAt(element: ReactNode, { path = '/', route = path, state }: { path?: string; route?: string; state?: unknown } = {}) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[{ pathname: route.split('?')[0], search: route.includes('?') ? `?${route.split('?')[1]}` : '', state }]}>
        <Routes>
          <Route path={path} element={element} />
          <Route path="*" element={<div>otra pantalla</div>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

/** Simula una pantalla angosta: las consultas de ancho máximo pasan a ser verdaderas. */
export function usePhone() {
  window.matchMedia = (query: string) =>
    ({ matches: query.includes('max-width'), media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
}
