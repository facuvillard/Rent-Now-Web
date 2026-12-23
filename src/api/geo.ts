const BASE = 'https://apis.datos.gob.ar/georef/api';

export interface Province {
  id: string;
  nombre: string;
}

async function get<T>(path: string, params: Record<string, string>): Promise<T> {
  const response = await fetch(`${BASE}/${path}?${new URLSearchParams(params)}`);
  if (!response.ok) throw new Error('No se pudo consultar la lista de ubicaciones');
  return response.json() as Promise<T>;
}

export const getProvinces = async () =>
  (await get<{ provincias: Province[] }>('provincias', { formato: 'json' })).provincias;

export const getCities = async (province: string, name: string) => {
  const { localidades } = await get<{ localidades: { nombre: string }[] }>('localidades', {
    nombre: name,
    provincia: province,
    max: '10',
  });
  return [...new Set(localidades.map((l) => l.nombre))];
};
