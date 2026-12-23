import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import EditComplejo from 'components/App/Complejos/EditComplejo/EditComplejo';
import RegisterComplejo from 'components/App/Complejos/RegisterComplejo/RegisterComplejo';
import EditEspacio from 'components/App/Espacios/EditEspacio';
import Espacios from 'components/App/Espacios/Espacios';
import RegisterEspacio from 'components/App/Espacios/RegisterEspacio';
import PhotosField from 'components/utils/PhotosField';
import { complex, renderAt, signIn, space } from './fixtures';
import { API, server } from './server';

const image = () => new File(['x'], 'foto.png', { type: 'image/png' });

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

describe('alta de complejo', () => {
  it('envía los datos de todos los pasos', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/media`, () => HttpResponse.json({ url: 'http://img/1.png' })),
      http.post(`${API}/complexes`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(complex);
      }),
    );
    renderAt(<RegisterComplejo />);
    const next = () => userEvent.click(screen.getByRole('button', { name: /Siguiente|Finalizar/ }));

    await next();
    expect(screen.getByText(/entre 3 y 80/)).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: /Nombre del Complejo/ }), 'El Potrero');
    await userEvent.type(screen.getByRole('textbox', { name: /Teléfono/ }), '3511234567');
    await userEvent.type(screen.getByRole('textbox', { name: /Correo/ }), 'potrero@test.com');
    await next();
    await userEvent.upload(screen.getByTestId('photo-input'), image());
    await screen.findByAltText('Foto 1');
    await next();
    await choose(/Provincia/, 'Córdoba');
    await userEvent.type(screen.getByRole('combobox', { name: /Ciudad/ }), 'Córdoba');
    await userEvent.type(screen.getByRole('textbox', { name: /Calle/ }), 'Colón');
    await userEvent.type(screen.getByRole('textbox', { name: /Número/ }), '10');
    await next();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Abre Lunes' }));
    await next();

    await waitFor(() => expect(body).toBeDefined());
    expect(body).toMatchObject({
      name: 'El Potrero',
      phone: '3511234567',
      email: 'potrero@test.com',
      photos: ['http://img/1.png'],
      province: 'Córdoba',
      city: 'Córdoba',
      street: 'Colón',
      number: '10',
      schedules: { MONDAY: { open: false }, TUESDAY: { open: true, from: '08:00', to: '23:00' } },
    });
  });
});

describe('edición de complejo', () => {
  const open = () => {
    signIn();
    server.use(http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)));
    renderAt(<EditComplejo />, { path: '/c/:idComplejo', route: '/c/c1' });
  };

  it('guardar horarios no envía otras secciones', async () => {
    let body: object = {};
    server.use(
      http.patch(`${API}/complexes/c1`, async ({ request }) => {
        body = (await request.json()) as object;
        return HttpResponse.json(complex);
      }),
    );
    open();
    await userEvent.click(await screen.findByRole('button', { name: 'Días y Horarios de Atención' }));
    await userEvent.click(screen.getByRole('button', { name: 'Actualizar Horarios' }));
    expect(await screen.findByText(/se guardaron/)).toBeInTheDocument();
    expect(Object.keys(body)).toEqual(['schedules']);
  });

  it('pide la baja con un motivo', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/complexes/c1/deletion-request`, async ({ request }) => {
        body = await request.json();
        return new HttpResponse(null, { status: 204 });
      }),
    );
    open();
    await userEvent.click(await screen.findByRole('button', { name: 'Solicitud de Baja del Complejo' }));
    await userEvent.click(screen.getByRole('button', { name: 'Solicitar Baja del Complejo' }));
    await userEvent.type(screen.getByRole('textbox', { name: /Motivo/ }), 'Cierro');
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar Solicitud' }));
    expect(await screen.findByText(/Recibimos tu solicitud/)).toBeInTheDocument();
    expect(body).toEqual({ reason: 'Cierro' });
  });
});

describe('espacios', () => {
  const route = { path: '/c/:idComplejo', route: '/c/c1' };

  it('crea un espacio', async () => {
    let body: unknown;
    server.use(
      http.post(`${API}/spaces`, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(space);
      }),
    );
    renderAt(<RegisterEspacio />, route);
    await userEvent.type(screen.getByRole('textbox', { name: /Nombre/ }), 'Cancha 2');
    await choose(/Tipo de Espacio/, 'Cancha Paddle');
    await userEvent.type(screen.getByRole('spinbutton', { name: /Precio/ }), '1500');
    await userEvent.click(screen.getByRole('button', { name: 'Registrar Espacio' }));
    await waitFor(() => expect(body).toMatchObject({ complexId: 'c1', name: 'Cancha 2', spaceType: 'Cancha Paddle', price: 1500 }));
  });

  it('edita un espacio', async () => {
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
    await userEvent.click(screen.getByRole('button', { name: 'Actualizar Datos' }));
    expect(await screen.findByText(/actualizado correctamente/)).toBeInTheDocument();
    expect(body).toMatchObject({ name: 'Cancha 1', price: 2000 });
  });

  it('elimina un espacio previa confirmación', async () => {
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
    await userEvent.click(screen.getByRole('button', { name: 'Sí, Eliminar' }));
    expect(await screen.findByText(/No tienes espacios/)).toBeInTheDocument();
  });
});
