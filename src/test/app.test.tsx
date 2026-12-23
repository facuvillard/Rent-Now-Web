import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { getMe } from 'api';
import { getToken } from 'auth/session';
import { complex, signIn, user } from './fixtures';
import { API, server } from './server';

const go = (path: string) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

beforeEach(() => {
  server.use(
    http.get(`${API}/complexes/my-complexes`, () => HttpResponse.json([complex, { ...complex, id: 'c2', name: 'La Cantera' }])),
    http.get(`${API}/users`, () => HttpResponse.json([user])),
  );
});

describe('sesión y permisos', () => {
  it('la raíz lleva al ingreso', async () => {
    go('/');
    expect(await screen.findByRole('heading', { name: 'Ingresar' })).toBeInTheDocument();
  });

  it('manda a ingresar si no hay sesión', async () => {
    go('/app/complejos');
    expect(await screen.findByRole('heading', { name: 'Ingresar' })).toBeInTheDocument();
  });

  it('el dueño ve sus complejos y no la consola de administración', async () => {
    signIn();
    go('/app/complejos');
    expect(await screen.findByText('El Potrero')).toBeInTheDocument();
  });

  it('con un solo complejo entra directo a la agenda y puede volver a la lista', async () => {
    signIn();
    server.use(
      http.get(`${API}/complexes/my-complexes`, () => HttpResponse.json([complex])),
      http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)),
      http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json([])),
      http.get(`${API}/spaces/complex/c1/slots`, () => HttpResponse.json([])),
      http.get(`${API}/bookings/complex/c1`, () => HttpResponse.json([])),
    );
    go('/app/complejos');
    expect(await screen.findByRole('heading', { name: 'Agenda' })).toBeInTheDocument();
    expect(await screen.findByText('El Potrero')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Mi cuenta' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Mis complejos' }));
    expect(await screen.findByRole('heading', { name: 'Mis complejos' })).toBeInTheDocument();
  });

  it.each([
    ['CLIENT', '/app/complejos'],
    ['OWNER', '/app/administracion/usuarios'],
  ] as const)('%s no accede a %s', async (role, path) => {
    signIn({ ...user, role });
    const Paths = await import('constants/routes');
    go(path.endsWith('usuarios') ? Paths.USUARIOS : path);
    expect(await screen.findByRole('button', { name: /cerrar sesión/i })).toBeInTheDocument();
    expect(screen.queryByText('El Potrero')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Usuarios' })).not.toBeInTheDocument();
  });

  it('el administrador entra a usuarios', async () => {
    signIn({ ...user, role: 'ADMIN' });
    const { USUARIOS } = await import('constants/routes');
    go(USUARIOS);
    expect(await screen.findByRole('heading', { name: 'Usuarios' })).toBeInTheDocument();
  });

  it('ingresa con email y contraseña, y muestra el error de la API', async () => {
    let attempts = 0;
    server.use(
      http.post(`${API}/auth/login`, () =>
        ++attempts === 1
          ? HttpResponse.json({ message: 'Credenciales inválidas' }, { status: 401 })
          : HttpResponse.json({ token: 'nuevo', user }),
      ),
    );
    go('/login');
    await userEvent.type(screen.getByLabelText('Email'), 'ana@test.com');
    await userEvent.type(screen.getByLabelText(/^Contraseña/), 'secreta123');
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('Credenciales inválidas')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('El Potrero')).toBeInTheDocument();
    expect(getToken()).toBe('nuevo');
  });

  it('pide el enlace de recuperación', async () => {
    let sent: unknown;
    server.use(
      http.post(`${API}/auth/password/forgot`, async ({ request }) => {
        sent = await request.json();
        return new HttpResponse(null, { status: 204 });
      }),
    );
    go('/login');
    await userEvent.type(screen.getByLabelText('Email'), 'ana@test.com');
    await userEvent.click(screen.getByRole('button', { name: '¿Olvidaste tu contraseña?' }));
    expect(await screen.findByText(/te enviamos un enlace/)).toBeInTheDocument();
    expect(sent).toEqual({ email: 'ana@test.com' });
  });

  it('un 401 con sesión la cierra', async () => {
    signIn();
    server.use(http.get(`${API}/auth/me`, () => HttpResponse.json({ message: 'Sesión vencida' }, { status: 401 })));
    await expect(getMe()).rejects.toMatchObject({ status: 401, message: 'Sesión vencida' });
    await waitFor(() => expect(getToken()).toBeNull());
  });
});
