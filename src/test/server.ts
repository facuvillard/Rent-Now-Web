import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const GEO = 'https://apis.datos.gob.ar/georef/api';

export const server = setupServer(
  http.get(`${GEO}/provincias`, () => HttpResponse.json({ provincias: [{ id: '14', nombre: 'Córdoba' }] })),
  http.get(`${GEO}/localidades`, () => HttpResponse.json({ localidades: [{ nombre: 'Córdoba' }] })),
);
export const API = 'http://api.test/api';
