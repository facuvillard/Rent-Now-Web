import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import Agenda from 'components/App/Reservas/Agenda';
import { dayWindow } from 'components/App/Reservas/shift';
import { toDateInput, dateTime } from 'utils/format';
import { booking, complex, renderAt, space } from './fixtures';
import { API, server } from './server';

const today = toDateInput(new Date());
const slot = { startTime: '2099-01-10T20:00:00', endTime: '2099-01-10T21:30:00', availableSpaceIds: ['s1'] };
const second = { ...space, id: 's2', name: 'Cancha 2' };

function open(bookings: object[] = [], spaces = [space, second]) {
  server.use(
    http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)),
    http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json(spaces)),
    http.get(`${API}/spaces/complex/c1/slots`, () => HttpResponse.json([slot])),
    http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json(bookings)),
  );
  renderAt(<Agenda />, { path: '/c/:idComplejo', route: '/c/c1' });
}

async function fill() {
  await userEvent.click(await screen.findByRole('button', { name: 'Nueva reserva' }));
  await waitFor(() => expect(screen.getByRole('combobox', { name: /Horario/ })).not.toHaveAttribute('aria-disabled'));
  await userEvent.click(screen.getByRole('combobox', { name: /Horario/ }));
  await userEvent.click(await screen.findByRole('option', { name: /20:00/ }));
  await userEvent.type(screen.getByRole('textbox', { name: 'Nombre' }), 'Juan');
}

const todays = { ...booking, startTime: `${today}T20:00:00`, endTime: `${today}T21:30:00` };

describe('agenda', () => {
  it('muestra una columna por cancha y los turnos del día', async () => {
    open([todays]);
    expect(await screen.findByText('Ana Pérez')).toBeInTheDocument();
    expect(screen.getByText('Cancha 1')).toBeInTheDocument();
    expect(screen.getByText('Cancha 2')).toBeInTheDocument();
  });

  it('no permite reservar si todas las canchas están en mantenimiento', async () => {
    open([], [{ ...space, status: 'Mantenimiento' }]);
    expect(await screen.findByRole('button', { name: 'Nueva reserva' })).toBeDisabled();
  });

  it('reserva con nombre y marca el pago', async () => {
    let body: unknown;
    let paid: unknown;
    server.use(
      http.post(`${API}/bookings`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(booking);
      }),
      http.patch(`${API}/bookings/b1/payment`, async ({ request }) => {
        paid = await request.json();
        return HttpResponse.json(booking);
      }),
    );
    open();
    await fill();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Pagado' }));
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(await screen.findByText('Reserva registrada')).toBeInTheDocument();
    expect(body).toEqual({ spaceId: 's1', startTime: slot.startTime, clientName: 'Juan' });
    expect(paid).toEqual({ paid: true });
  });

  it('ante un 409 muestra el motivo y no informa éxito', async () => {
    server.use(http.post(`${API}/bookings`, () => HttpResponse.json({ message: 'El turno ya está reservado' }, { status: 409 })));
    open();
    await fill();
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(await screen.findByText('El turno ya está reservado')).toBeInTheDocument();
    expect(screen.queryByText('Reserva registrada')).not.toBeInTheDocument();
  });

  it('crea un turno fijo', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/bookings/series`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json([booking, { ...booking, id: 'b2' }]);
      }),
    );
    open();
    await fill();
    await userEvent.click(screen.getByRole('checkbox', { name: /Turno fijo/ }));
    await userEvent.type(screen.getByLabelText('Repetir hasta'), '2099-02-10');
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }));
    expect(await screen.findByText('Se registraron 2 turnos')).toBeInTheDocument();
    expect(body).toMatchObject({ until: '2099-02-10', booking: { spaceId: 's1', clientName: 'Juan' } });
  });

  it('cancela un turno con motivo y marca el pago', async () => {
    let status: unknown;
    let paid: unknown;
    server.use(
      http.patch(`${API}/bookings/b1/status`, async ({ request }) => {
        status = await request.json();
        return HttpResponse.json(booking);
      }),
      http.patch(`${API}/bookings/b1/payment`, async ({ request }) => {
        paid = await request.json();
        return HttpResponse.json(booking);
      }),
    );
    open([todays]);
    await userEvent.click(await screen.findByText('Ana Pérez'));
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Pagado' }));
    await waitFor(() => expect(paid).toEqual({ paid: true }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar reserva' }));
    await userEvent.type(screen.getByRole('textbox', { name: /Motivo/ }), 'Lluvia');
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar cancelación' }));
    await waitFor(() => expect(status).toEqual({ status: 'CANCELADA', reason: 'Lluvia' }));
  });

  it('corre la agenda cuando el complejo cierra después de medianoche', () => {
    const late = { ...complex, schedules: { SATURDAY: { open: true, from: '09:00', to: '01:00' } } };
    const view = dayWindow(late, '2099-01-10'); // sábado
    expect(view.offset).toBe(1);
    expect(dateTime(view.min.toISOString())).toBe('10/01/2099 08:00');
    expect(dateTime(view.shift('2099-01-11T00:00:00').toISOString())).toBe('10/01/2099 23:00');
  });
});
