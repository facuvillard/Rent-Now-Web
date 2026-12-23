import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import RegisterReserva from 'components/App/Reservas/RegisterReserva';
import ReservasByEspacio from 'components/App/Reservas/ReservasByEspacio';
import ReservasList from 'components/App/Reservas/ReservasList';
import ReservasPendientes from 'components/App/Reservas/ReservasPendientesList';
import { toDateInput } from 'utils/format';
import { booking, renderAt, space } from './fixtures';
import { API, server } from './server';

const route = { path: '/c/:idComplejo', route: '/c/c1' };
const slot = { startTime: '2099-01-10T20:00:00', endTime: '2099-01-10T21:00:00', availableSpaceIds: ['s1'] };
const client = { id: 'k1', firstName: 'Juan', lastName: 'Gómez', phone: '3515551234', email: null };

async function pickTime() {
  await waitFor(() => expect(screen.getByRole('combobox', { name: /Horario/ })).not.toHaveAttribute('aria-disabled'));
  await userEvent.click(screen.getByRole('combobox', { name: /Horario/ }));
  await userEvent.click(await screen.findByRole('option', { name: /20:00/ }));
}

async function findClient() {
  await userEvent.type(screen.getByRole('textbox', { name: /Buscar por Teléfono/ }), client.phone);
  await userEvent.click(screen.getByRole('button', { name: 'Buscar cliente' }));
  await screen.findByDisplayValue('Juan Gómez');
}

const slotsAndClients = () =>
  server.use(
    http.get(`${API}/spaces/complex/c1/slots`, () => HttpResponse.json([slot])),
    http.get(`${API}/complexes/c1/clients`, () => HttpResponse.json([client])),
  );

describe('reserva de mostrador', () => {
  const open = (onCreated: (m: string) => void = () => {}) =>
    renderAt(<RegisterReserva complexId="c1" space={space} onCreated={onCreated} />);

  it('reserva para un cliente existente y marca el pago', async () => {
    let body: unknown;
    let paid: unknown;
    slotsAndClients();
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
    let message = '';
    open((m) => (message = m));
    await pickTime();
    await findClient();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Cobrado / Pagado' }));
    await userEvent.click(screen.getByRole('button', { name: /Confirmar y Guardar/ }));
    await waitFor(() => expect(message).toBe('Reserva registrada con éxito'));
    expect(body).toMatchObject({ spaceId: 's1', complexId: 'c1', startTime: slot.startTime, durationMinutes: 60, complexClientId: 'k1' });
    expect(paid).toEqual({ paid: true });
  });

  it('ante un 409 muestra el conflicto y no informa éxito', async () => {
    slotsAndClients();
    server.use(http.post(`${API}/bookings`, () => HttpResponse.json({ message: 'El horario ya está reservado' }, { status: 409 })));
    let message = '';
    open((m) => (message = m));
    await pickTime();
    await findClient();
    await userEvent.click(screen.getByRole('button', { name: /Confirmar y Guardar/ }));
    expect(await screen.findByText('El horario ya está reservado')).toBeInTheDocument();
    expect(message).toBe('');
  });

  it('crea el cliente una sola vez y reserva un turno fijo', async () => {
    let clients = 0;
    let series = 0;
    let body: unknown;
    slotsAndClients();
    server.use(
      http.post(`${API}/complexes/c1/clients`, () => (clients++, HttpResponse.json(client))),
      http.post(`${API}/bookings/series`, async ({ request }) => {
        body = await request.json();
        return ++series === 1
          ? HttpResponse.json({ message: 'Fechas ocupadas: 2099-01-17' }, { status: 409 })
          : HttpResponse.json([booking, { ...booking, id: 'b2' }]);
      }),
    );
    let message = '';
    open((m) => (message = m));
    await pickTime();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Registrar como Cliente Nuevo' }));
    await userEvent.type(screen.getByRole('textbox', { name: /Teléfono Móvil/ }), client.phone);
    await userEvent.type(screen.getByRole('textbox', { name: 'Nombre' }), 'Juan');
    await userEvent.click(screen.getByRole('checkbox', { name: /Turno fijo/ }));
    await userEvent.type(screen.getByLabelText('Repetir hasta'), '2099-02-10');
    await userEvent.click(screen.getByRole('button', { name: /Confirmar y Guardar/ }));
    expect(await screen.findByText(/Fechas ocupadas/)).toBeInTheDocument();
    await pickTime();
    await userEvent.click(screen.getByRole('button', { name: /Confirmar y Guardar/ }));
    await waitFor(() => expect(message).toBe('Se registraron 2 turnos'));
    expect(clients).toBe(1);
    expect(body).toMatchObject({ until: '2099-02-10', booking: { complexClientId: 'k1' } });
  });
});

describe('calendario, historial y pendientes', () => {
  it('muestra los turnos del espacio en el calendario', async () => {
    const today = toDateInput(new Date());
    server.use(
      http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json([space])),
      http.get(`${API}/bookings/complex/c1`, () =>
        HttpResponse.json([{ ...booking, startTime: `${today}T20:00:00`, endTime: `${today}T21:00:00` }]),
      ),
    );
    renderAt(<ReservasByEspacio />, route);
    expect(await screen.findByText(/Ana Pérez \(CONFIRMADA\)/)).toBeInTheDocument();
  });

  it('cambia el estado y el pago desde el historial', async () => {
    let status: unknown;
    server.use(
      http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json([booking])),
      http.patch(`${API}/bookings/b1/status`, async ({ request }) => {
        status = await request.json();
        return HttpResponse.json(booking);
      }),
    );
    renderAt(<ReservasList />, route);
    await userEvent.click(await screen.findByRole('button', { name: 'Modificar reserva de Ana Pérez' }));
    await userEvent.click(screen.getByRole('combobox', { name: /Estado/ }));
    await userEvent.click(await screen.findByRole('option', { name: 'EN CURSO' }));
    await userEvent.click(screen.getByRole('button', { name: 'Guardar Cambios' }));
    await waitFor(() => expect(status).toMatchObject({ status: 'EN_CURSO' }));
  });

  it('las reservas creadas aparecen como pendientes y se confirman', async () => {
    let current = { ...booking, status: 'CREADA' };
    server.use(
      http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json([current])),
      http.patch(`${API}/bookings/b1/status`, () => {
        current = { ...current, status: 'CONFIRMADA' };
        return HttpResponse.json(current);
      }),
    );
    renderAt(<ReservasPendientes />, route);
    await userEvent.click(await screen.findByRole('button', { name: 'Confirmar reserva de Ana Pérez' }));
    expect(await screen.findByText('No hay reservas pendientes')).toBeInTheDocument();
  });
});
