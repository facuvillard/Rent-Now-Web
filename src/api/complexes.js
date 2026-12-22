import apiClient from './client';

export async function getEnabledComplexesApi() {
  try {
    const data = await apiClient.get('/complexes');
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getNearbyComplexesApi(coords, radius = 25000) {
  try {
    const [lat, lng] = Array.isArray(coords) ? coords : [coords.lat, coords.lng];
    const data = await apiClient.get(`/complexes/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getComplexByIdApi(id) {
  try {
    const data = await apiClient.get(`/complexes/${id}`);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function getMyComplexesApi() {
  try {
    const data = await apiClient.get('/complexes/my-complexes');
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function saveComplexApi(complex) {
  try {
    const data = complex.id
      ? await apiClient.put(`/complexes/${complex.id}`, complex)
      : await apiClient.post('/complexes', complex);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function deleteComplexApi(id) {
  try {
    await apiClient.delete(`/complexes/${id}`);
    return { status: 'OK' };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function getComplexesByFiltersApi(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.provincia || filters.province) params.append('province', filters.provincia || filters.province);
    if (filters.ciudad || filters.city) params.append('city', filters.ciudad || filters.city);
    const spaceType = filters.tipoEspacio || filters.spaceType;
    if (spaceType && spaceType !== 'Todos') params.append('spaceType', spaceType);

    const data = await apiClient.get(`/complexes?${params.toString()}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

// Aliases for compatibility
export const getComplejosEnabledApi = getEnabledComplexesApi;
export const getNearbyComplejos = getNearbyComplexesApi;
export const getComplejosById = getComplexByIdApi;
export const getComplejosByFilters = getComplexesByFiltersApi;
export const saveComplejo = saveComplexApi;
export const deleteComplejo = deleteComplexApi;

export const getComplejosByUserApi = getMyComplexesApi;
export const getComplejosApi = getEnabledComplexesApi;
export const createComplejoApi = saveComplexApi;
export const updateComplejoApi = saveComplexApi;

export const habilitarComplejoApi = async (id, habilitado) => {
  return saveComplexApi({ id, habilitado });
};

export const getClienteByNumeroTelefono = async (complejoId, phone) => {
  return { status: 'OK', data: null };
};

export const addClienteToComplejo = async (complejoId, client) => {
  return { status: 'OK' };
};

