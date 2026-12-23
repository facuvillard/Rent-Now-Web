import { http, HttpResponse } from 'msw';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { EditComplejo } from 'components/App/Complejos/ComplexForm';
import { complex, renderAt, signIn } from './fixtures';
import { API, server } from './server';

/** Abre la edición de un complejo y devuelve lo que se guarda. */
async function edit() {
  const saved: Record<string, unknown>[] = [];
  signIn();
  server.use(
    http.get(`${API}/complexes/c1`, () => HttpResponse.json(complex)),
    http.patch(`${API}/complexes/c1`, async ({ request }) => {
      saved.push((await request.json()) as Record<string, unknown>);
      return HttpResponse.json(complex);
    }),
  );
  renderAt(<EditComplejo />, { path: '/complejos/:idComplejo', route: '/complejos/c1' });
  await screen.findByRole('button', { name: 'Usar mi ubicación' });
  const save = async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() => expect(saved).toHaveLength(1));
    return saved[0];
  };
  return save;
}

const geolocation = (getCurrentPosition: Geolocation['getCurrentPosition']) =>
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition } });

describe('ubicación del complejo', () => {
  afterEach(() => {
    delete (navigator as unknown as Record<string, unknown>).geolocation;
  });

  it('guarda sin ubicación si no se marcó nada', async () => {
    const save = await edit();
    expect(await save()).not.toHaveProperty('latitude');
  });

  it('marca el complejo tocando el mapa', async () => {
    const save = await edit();
    fireEvent.click(document.querySelector('.leaflet-container')!);
    expect(document.querySelector('.leaflet-marker-icon')).toBeInTheDocument();
    expect(await save()).toMatchObject({ latitude: expect.any(Number), longitude: expect.any(Number) });
  });

  it('usa la ubicación del dispositivo', async () => {
    geolocation((ok) => ok({ coords: { latitude: -31.4, longitude: -64.2 } } as GeolocationPosition));
    const save = await edit();
    await userEvent.click(screen.getByRole('button', { name: 'Usar mi ubicación' }));
    expect(await save()).toMatchObject({ latitude: -31.4, longitude: -64.2 });
  });

  it('avisa si el navegador no la da', async () => {
    geolocation((_ok, fail) => fail!({} as GeolocationPositionError));
    await edit();
    await userEvent.click(screen.getByRole('button', { name: 'Usar mi ubicación' }));
    expect(screen.getByText(/No pudimos obtener tu ubicación/)).toBeInTheDocument();
  });
});
