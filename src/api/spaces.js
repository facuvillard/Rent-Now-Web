import apiClient from './client';

export async function getSpacesByComplexApi(complexId) {
  try {
    const data = await apiClient.get(`/spaces/complex/${complexId}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getSpaceTypesByComplexApi(complexId) {
  try {
    const data = await apiClient.get(`/spaces/complex/${complexId}/types`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getAvailableSlotsApi(complexId, spaceType, date, durationHours = 1) {
  try {
    const formattedDate = typeof date === 'string' ? date : date.toISOString().split('T')[0];
    const typeParam = spaceType ? `&spaceType=${encodeURIComponent(spaceType)}` : '';
    const data = await apiClient.get(`/spaces/complex/${complexId}/slots?date=${formattedDate}&durationHours=${durationHours}${typeParam}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function saveSpaceApi(spaceData) {
  try {
    const data = spaceData.id
      ? await apiClient.put(`/spaces/${spaceData.id}`, spaceData)
      : await apiClient.post('/spaces', spaceData);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function deleteSpaceApi(id) {
  try {
    await apiClient.delete(`/spaces/${id}`);
    return { status: 'OK' };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function getSpaceByIdApi(id) {
  try {
    const data = await apiClient.get(`/spaces/${id}`);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

// Aliases for compatibility
export const getEspaciosByComplejo = getSpacesByComplexApi;
export const getEspaciosByIdComplejo = getSpacesByComplexApi;
export const getEspacioById = getSpaceByIdApi;
export const getTiposEspacioByComplejoId = getSpaceTypesByComplexApi;
export const saveEspacio = saveSpaceApi;
export const createEspacio = saveSpaceApi;
export const updateEspacioApi = saveSpaceApi;
export const deleteEspacio = deleteSpaceApi;
export const bajaEspacioApi = deleteSpaceApi;
export const getDocRefApi = () => ({ id: 'space-' + Math.random().toString(36).substring(2, 9) });
