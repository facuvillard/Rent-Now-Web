import { http, HttpResponse } from 'msw';
import { API, server } from './server';
import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AuthProvider from 'auth/AuthProvider';
import type { Booking, Complex, Space, User } from 'api';

export const user: User = {
  id: 'u1', email: 'ana@test.com', firstName: 'Ana', lastName: 'Pérez', role: 'OWNER', phone: '351', province: 'Córdoba',
  city: 'Córdoba', address: null, birthDate: '2000-01-01', enabled: true, profileComplete: true,
};
export const complex: Complex = {
  id: 'c1', name: 'El Potrero', phone: '351', email: 'potrero@test.com', province: 'Córdoba', city: 'Córdoba', neighborhood: null,
  street: 'Colón', number: '10', latitude: -31.4, longitude: -64.1, instagram: null, facebook: null, twitter: null,
  photos: [], schedules: {}, bookingParameters: null, averageRating: 0, enabled: true, spaceTypes: ['Cancha Paddle'],
};
export const space: Space = {
  id: 's1', complexId: 'c1', name: 'Cancha 1', description: null, spaceType: 'Cancha Paddle', price: 1000,
  status: 'Disponible', capacity: 4, floorType: 'Cemento', infrastructure: 'Techada', photos: [],
};
export const booking: Booking = {
  id: 'b1', complexId: 'c1', complexName: 'El Potrero', spaceId: 's1', spaceName: 'Cancha 1', spaceType: 'Cancha Paddle',
  clientId: 'u1', clientName: 'Ana Pérez', clientPhone: null, clientEmail: null, startTime: '2099-01-10T20:00:00',
  endTime: '2099-01-10T21:00:00', bookingDate: '2099-01-10', durationMinutes: 60, amount: 1000, paid: false,
  status: 'CONFIRMADA', reviewed: false, appBooking: true, seriesId: null, cancellableUntil: '2099-01-10T18:00:00',
  history: [{ status: 'CREADA', reason: null, date: '2099-01-01T10:00:00' }],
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
