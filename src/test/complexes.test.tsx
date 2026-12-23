import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { EditComplejo, RegisterComplejo } from 'components/App/Complejos/ComplexForm';
import EditEspacio from 'components/App/Espacios/EditEspacio';
import Espacios from 'components/App/Espacios/Espacios';
import RegisterEspacio from 'components/App/Espacios/RegisterEspacio';
import PhotosField from 'components/utils/PhotosField';
import { complex, renderAt, signIn, space } from './fixtures';
import { API, server } from './server';

const image = () => new File(['x'], 'foto.png', { type: 'image/png' });
const route = { path: '/c/:idComplejo', route: '/c/c1' };

async function choose(label: RegExp, option: string) {
  await userEvent.click(screen.getByRole('combobox', { name: label }));
  await userEvent.click(await screen.findByRole('option', { name: option }));
}

describe('fotos', () => {
  it('sube a la API y conserva las que subieron si una falla', async () => {
    let calls = 0;
    server.use(
      http.post(`${API}/media`, () =>
        ++calls === 1 ? HttpResponse.json({ url: 'http://img/1.png' }) : HttpResponse.json({ message: 'sin espacio' }, { status: 500 }),
      ),
    );
    let urls: string[] = [];
    renderAt(<PhotosField value={[]} max={5} onChange={(v) => (urls = v)} />);
    await userEvent.upload(screen.getByTestId('photo-input'), [image(), image()]);
    expect(await screen.findByText(/No se pudo subir la foto: sin espacio/)).toBeInTheDocument();
    expect(urls).toEqual(['http://img/1.png']);
  });
});

describe('complejo', () => {
  it('se registra en un solo formulario y queda pendiente de habilitación', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/complexes`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ ...complex, enabled: false });
      }),
    );
    renderAt(<RegisterComplejo />);
    await userEvent.click(screen.getByRole('button', { name: 'Registrar complejo' }));
    expect(screen.getByText(/entre 3 y 80/)).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: /Nombre del complejo/ }), 'El Potrero');
    await userEvent.type(screen.getByRole('textbox', { name: /Teléfono/ }), '3511234567');
    await choose(/Provincia/, 'Córdoba');
    await userEvent.type(screen.getByRole('combobox', { name: /Ciudad/ }), 'Córdoba');
    await userEvent.type(screen.getByRole('textbox', { name: /Calle/ }), 'Colón');
    await userEvent.type(screen.getByRole('textbox', { name: /Número/ }), '10');
    await userEvent.click(screen.getByRole('switch', { name: 'Abre Lunes' }));
    await userEvent.click(screen.getByRole('button', { name: 'Registrar complejo' }));
    expect(await screen.findByText(/pendiente de habilitación/)).toBeInTheDocument();
    expect(body).toMatchObject({
      name: 'El Potrero', phone: '3511234567', province: 'Córdoba', city: 'Córdoba', street: 'Colón', number: '10',
      schedules: { MONDAY: { open: false }, TUESDAY: { open: true, from: '08:00', to: '23:00' } },
    });
  });

  it('se edita en el mismo formulario', async () => {
    let body: unknown;
    signIn();
    server.use(
      http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)),
      http.patch(`${API}/complexes/c1`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(complex);
      }),
    );
    renderAt(<EditComplejo />, route);
    await userEvent.click(await screen.findByRole('button', { name: 'Guardar cambios' }));
    expect(await screen.findByText(/se guardaron/)).toBeInTheDocument();
    expect(body).toMatchObject({ name: 'El Potrero', street: 'Colón' });
  });
});

describe('canchas', () => {
  it('crea una cancha con la duración elegida', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/spaces`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(space);
      }),
    );
    renderAt(<RegisterEspacio />, route);
    await userEvent.type(screen.getByRole('textbox', { name: /Nombre/ }), 'Cancha 2');
    await choose(/Deporte/, 'Pádel');
    await userEvent.type(screen.getByRole('spinbutton', { name: /Precio/ }), '1500');
    await choose(/Duración/, '90 minutos');
    await userEvent.click(screen.getByRole('button', { name: 'Crear cancha' }));
    await waitFor(() => expect(body).toMatchObject({ complexId: 'c1', name: 'Cancha 2', spaceType: 'Cancha Paddle', price: 1500, turnMinutes: 90 }));
  });

  it('edita una cancha', async () => {
    let body: unknown;
    server.use(
      http.get(`${API}/spaces/s1`, () => HttpResponse.json(space)),
      http.patch(`${API}/spaces/s1`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(space);
      }),
    );
    renderAt(<EditEspacio />, { path: '/c/:idComplejo/:idEspacio', route: '/c/c1/s1' });
    const price = await screen.findByRole('spinbutton', { name: /Precio/ });
    await userEvent.clear(price);
    await userEvent.type(price, '2000');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect(await screen.findByText('Cancha actualizada')).toBeInTheDocument();
    expect(body).toMatchObject({ name: 'Cancha 1', price: 2000, turnMinutes: 90 });
  });

  it('elimina una cancha previa confirmación', async () => {
    let deleted = false;
    server.use(
      http.get(`${API}/spaces/complex/c1`, () => HttpResponse.json(deleted ? [] : [space])),
      http.delete(`${API}/spaces/s1`, () => {
        deleted = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderAt(<Espacios />, route);
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sí, eliminar' }));
    expect(await screen.findByText(/No hay canchas/)).toBeInTheDocument();
  });
});
