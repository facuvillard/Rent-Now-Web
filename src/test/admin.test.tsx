import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import AdminComplejos from 'components/Admin/Complejos/Complejos';
import Ranking from 'components/Admin/Estadisticas/RankingConcurrencia';
import Users from 'components/Admin/Users/Users';
import HomeComplejo from 'components/App/Complejos/Complejos/HomeComplejo/HomeComplejo';
import { byBand, byDay } from 'components/App/Estadisticas/occupancy';
import ReporteConcurrencia from 'components/App/Estadisticas/ReporteConcurrencia';
import Valoraciones from 'components/App/Valoraciones/ValoracionesList';
import Navbar from 'components/Layout/Navbar';
import { complex, renderAt, signIn, space, user } from './fixtures';
import { API, server } from './server';

const route = { path: '/c/:idComplejo', route: '/c/c1' };
const ok = () => new HttpResponse(null, { status: 204 });

describe('reportes', () => {
  it('estados vacíos de panel, concurrencia, valoraciones, ranking y notificaciones', async () => {
    server.use(
      http.get(`${API}/complexes/c1/reports/dashboard`, () =>
        HttpResponse.json({ completed: 0, unfulfilled: 0, appBookings: 0, counterBookings: 0, spaces: [] }),
      ),
      http.get(`${API}/complexes/c1/reports/occupancy`, () => HttpResponse.json({ total: 0, cells: [] })),
      http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json([])),
      http.get(`${API}/reviews/complex/c1`, () => HttpResponse.json([])),
      http.get(`${API}/admin/reports/ranking`, () => HttpResponse.json([])),
      http.get(`${API}/notifications`, () => HttpResponse.json([])),
    );
    renderAt(<HomeComplejo />, route);
    expect((await screen.findAllByText(/No hay reservas cerradas/)).length).toBe(2);
    renderAt(<ReporteConcurrencia />, route);
    expect(await screen.findByText(/No hay reservas en el período/)).toBeInTheDocument();
    renderAt(<Valoraciones />, route);
    expect(await screen.findByText('Todavía no hay valoraciones')).toBeInTheDocument();
    renderAt(<Ranking />);
    expect(await screen.findByText('No hay reservas en esa fecha.')).toBeInTheDocument();
    renderAt(<Navbar />);
    await userEvent.click(screen.getByTestId('NotificationsIcon'));
    expect(screen.getByText('No tienes notificaciones pendientes.')).toBeInTheDocument();
  });

  it('agrupa la ocupación por día y por franja', () => {
    const data: Parameters<typeof byDay>[0] = {
      total: 5,
      cells: [
        { day: 'MONDAY', hour: 9, spaceId: 's1', bookings: 2 },
        { day: 'MONDAY', hour: 1, spaceId: 's1', bookings: 3 },
      ],
    };
    expect(byDay(data, [space])[0].data[0]).toEqual({ x: 'Lunes', y: 5 });
    const bands = byBand(data, [space], 'Lunes');
    expect(bands[0]).toEqual({ franja: 'Mañana', 'Cancha Paddle': 2 });
    expect(bands[3]).toEqual({ franja: 'Noche', 'Cancha Paddle': 3 });
  });
});

describe('usuarios', () => {
  const open = () => {
    signIn({ ...user, id: 'admin', role: 'ADMIN' });
    server.use(http.get(`${API}/users`, () => HttpResponse.json([user])));
    renderAt(<Users />);
  };

  it('el alta no lleva contraseña y avisa del enlace', async () => {
    let body: object = {};
    server.use(
      http.post(`${API}/users`, async ({ request }) => {
        body = (await request.json()) as object;
        return HttpResponse.json(user);
      }),
    );
    open();
    await userEvent.click(screen.getByRole('button', { name: 'Agregar Usuario' }));
    await userEvent.type(screen.getByRole('textbox', { name: 'Nombres' }), 'Luz');
    await userEvent.type(screen.getByRole('textbox', { name: 'Apellidos' }), 'Díaz');
    await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'luz@test.com');
    await userEvent.click(screen.getByRole('button', { name: 'Crear Usuario' }));
    expect(await screen.findByText(/enlace para definir su contraseña/)).toBeInTheDocument();
    expect(body).toMatchObject({ email: 'luz@test.com', role: 'OWNER' });
    expect(body).not.toHaveProperty('password');
  });

  it('edita y elimina', async () => {
    const calls: string[] = [];
    server.use(
      http.put(`${API}/users/u1`, () => (calls.push('patch'), HttpResponse.json(user))),
      http.delete(`${API}/users/u1`, () => (calls.push('delete'), ok())),
    );
    open();
    await userEvent.click(await screen.findByRole('button', { name: 'Editar a Ana Pérez' }));
    await userEvent.click(screen.getByRole('button', { name: 'Guardar Cambios' }));
    expect(await screen.findByText('Usuario actualizado con éxito')).toBeInTheDocument();
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar a Ana Pérez' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sí, Eliminar' }));
    await waitFor(() => expect(calls).toEqual(['patch', 'delete']));
  });
});

describe('habilitación de complejos', () => {
  it('si falla, el interruptor conserva el estado real', async () => {
    server.use(
      http.get(`${API}/admin/complexes`, () => HttpResponse.json([{ ...complex, enabled: false }])),
      http.patch(`${API}/complexes/c1/enabled`, () => HttpResponse.json({ message: 'No se pudo' }, { status: 500 })),
    );
    renderAt(<AdminComplejos />);
    const toggle = await screen.findByRole('checkbox', { name: 'Habilitar El Potrero' });
    await userEvent.click(toggle);
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar' }));
    expect(await screen.findByText('No se pudo')).toBeInTheDocument();
    expect(toggle).not.toBeChecked();
  });
});
