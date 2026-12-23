import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';
import Users from 'components/Admin/Users/Users';
import PhoneLayout from 'components/Layout/PhoneLayout';
import Agenda from 'components/App/Reservas/Agenda';
import { agendaRows } from 'components/App/Reservas/rows';
import { toDateInput } from 'utils/format';
import { booking, complex, renderAt, signIn, space, usePhone, user } from './fixtures';
import { API, server } from './server';

const today = toDateInput(new Date());
const at = (clock: string) => `${today}T${clock}:00`;
const slot = (from: string, to: string, ids = ['s1']) => ({ startTime: at(from), endTime: at(to), availableSpaceIds: ids });
const taken = { ...booking, startTime: at('18:00'), endTime: at('19:30') };

beforeEach(usePhone);

function open(spaces = [space, { ...space, id: 's2', name: 'Cancha 2' }], bookings = [taken]) {
  server.use(
    http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)),
    http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json(spaces)),
    http.get(`${API}/spaces/complex/c1/slots`, () => HttpResponse.json([slot('19:00', '20:30'), slot('20:00', '21:30', ['s1', 's2'])])),
    http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json(bookings)),
  );
  renderAt(<Agenda />, { path: '/c/:idComplejo', route: '/c/c1' });
}

describe('filas de la agenda', () => {
  it('quita los comienzos que se pisan con un turno y ordena pasando la medianoche', () => {
    const late = { startTime: '2099-01-11T00:00:00', endTime: '2099-01-11T01:30:00', availableSpaceIds: ['s1'] };
    const rows = agendaRows(space, [{ ...booking, startTime: '2099-01-10T20:00:00', endTime: '2099-01-10T21:30:00' }], [
      late,
      { startTime: '2099-01-10T19:00:00', endTime: '2099-01-10T20:30:00', availableSpaceIds: ['s1'] },
      { startTime: '2099-01-10T18:00:00', endTime: '2099-01-10T19:30:00', availableSpaceIds: ['s1'] },
    ]);
    expect(rows.map((r) => r.start.slice(11, 16))).toEqual(['18:00', '20:00', '00:00']);
  });
});

describe('agenda en el teléfono', () => {
  it('lista turnos y libres de una cancha por vez', async () => {
    open();
    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument();
    expect(screen.getByText('Debe')).toBeInTheDocument();
    expect(screen.getAllByText('Libre')).toHaveLength(1);
    await userEvent.click(screen.getByRole('tab', { name: 'Cancha 2' }));
    expect(screen.queryByText('Ana Pérez')).not.toBeInTheDocument();
    expect(screen.getAllByText('Libre')).toHaveLength(1);
  });

  it('reserva desde una fila libre en un diálogo a pantalla completa', async () => {
    let body: unknown;
    server.use(http.post(`${API}/bookings`, async ({ request }) => {
      body = await request.json();
      return HttpResponse.json(booking);
    }));
    open();
    await userEvent.click(await screen.findByRole('button', { name: /20:00.*Libre/ }));
    expect(screen.getByRole('dialog')).toHaveClass('MuiDialog-paperFullScreen');
    await userEvent.type(screen.getByRole('textbox', { name: 'Nombre' }), 'Juan');
    await waitFor(() => expect(screen.getByRole('combobox', { name: /Horario/ })).toHaveTextContent('20:00'));
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(await screen.findByText('Reserva registrada')).toBeInTheDocument();
    expect(body).toMatchObject({ spaceId: 's1', startTime: at('20:00') });
  });

  it('cobra un turno y la fila pasa a Pagado', async () => {
    let paid = false;
    server.use(http.patch(`${API}/bookings/b1/payment`, () => {
      paid = true;
      return HttpResponse.json(booking);
    }));
    open();
    server.use(http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json([{ ...taken, paid }])));
    await userEvent.click(await screen.findByRole('button', { name: /Ana Pérez/ }));
    await userEvent.click(screen.getByRole('checkbox', { name: 'Pagado' }));
    await userEvent.click(screen.getByRole('button', { name: 'Volver' }));
    const row = await screen.findByRole('button', { name: /Ana Pérez/ });
    await waitFor(() => expect(within(row).getByText('Pagado')).toBeInTheDocument());
  });

  it('cancela un turno', async () => {
    let body: unknown;
    server.use(http.patch(`${API}/bookings/b1/status`, async ({ request }) => {
      body = await request.json();
      return HttpResponse.json(booking);
    }));
    open();
    await userEvent.click(await screen.findByRole('button', { name: /Ana Pérez/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar reserva' }));
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar cancelación' }));
    expect(await screen.findByText('Reserva cancelada')).toBeInTheDocument();
    expect(body).toMatchObject({ status: 'CANCELADA' });
  });

  it('en mantenimiento muestra los turnos y ningún horario libre', async () => {
    open([{ ...space, status: 'Mantenimiento' }]);
    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument();
    expect(screen.getByText(/en mantenimiento/)).toBeInTheDocument();
    expect(screen.queryByText('Libre')).not.toBeInTheDocument();
  });

  it('si fallan los turnos no presenta horarios libres', async () => {
    open();
    server.use(http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json({ message: 'Se cayó' }, { status: 500 })));
    expect(await screen.findByText('Se cayó')).toBeInTheDocument();
    expect(screen.queryByText('Libre')).not.toBeInTheDocument();
  });
});

describe('navegación y administración en el teléfono', () => {
  it('muestra el menú abajo y las opciones arriba', async () => {
    signIn();
    server.use(http.get(`${API}/auth/me`, () => HttpResponse.json(user)));
    renderAt(<PhoneLayout title="Agenda">contenido</PhoneLayout>, { path: '/app/complejos/:id/agenda', route: '/app/complejos/c1/agenda' });
    const nav = screen.getByRole('navigation');
    for (const name of ['Agenda', 'Canchas', 'Mi complejo']) expect(within(nav).getByRole('link', { name })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Más opciones' }));
    expect(screen.getByRole('menuitem', { name: 'Cerrar sesión' })).toBeInTheDocument();
  });

  it('los usuarios se ven como tarjetas', async () => {
    server.use(http.get(`${API}/users`, () => HttpResponse.json([user])));
    renderAt(<Users />);
    expect(await screen.findByText('ana@test.com')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Habilitar a Ana Pérez' })).toBeInTheDocument();
  });
});
