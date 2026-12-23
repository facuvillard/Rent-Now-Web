import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import AdminComplejos from 'components/Admin/Complejos/Complejos';
import Users from 'components/Admin/Users/Users';
import { complex, renderAt, signIn, user } from './fixtures';
import { API, server } from './server';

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

  it('deshabilita una cuenta', async () => {
    let body: unknown;
    server.use(
      http.patch(`${API}/users/u1/enabled`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ ...user, enabled: false });
      }),
    );
    open();
    const toggle = await screen.findByRole('checkbox', { name: 'Habilitar a Ana Pérez' });
    await userEvent.click(toggle);
    await waitFor(() => expect(toggle).not.toBeChecked());
    expect(body).toEqual({ enabled: false });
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
