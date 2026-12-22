import apiClient from './client';

export async function getAllUsersApi() {
  try {
    const data = await apiClient.get('/users');
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getUserByIdApi(id) {
  try {
    const data = await apiClient.get(`/users/${id}`);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function toggleUserEnableApi(id) {
  try {
    const data = await apiClient.patch(`/users/${id}/toggle-enable`);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function deleteUserApi(id) {
  try {
    await apiClient.delete(`/users/${id}`);
    return { status: 'OK' };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function getNotificationsApi(unreadOnly = false) {
  try {
    const data = await apiClient.get(`/notifications?unreadOnly=${unreadOnly}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', data: [] };
  }
}

export async function markNotificationAsReadApi(id) {
  try {
    await apiClient.patch(`/notifications/${id}/read`);
    return { status: 'OK' };
  } catch (err) {
    return { status: 'ERROR', error: err };
  }
}

export async function getNotificacionesByUsuarioRealTime(userId, callback) {
  try {
    const res = await getNotificationsApi();
    const list = res.data || [];
    if (callback) callback(list);
    return () => {};
  } catch (err) {
    if (callback) callback([]);
    return () => {};
  }
}

export const setNotificationAsReaded = async (userId, notId) => {
  return markNotificationAsReadApi(notId);
};

export async function createUserApi(userData) {
  try {
    const payload = {
      email: userData.email,
      password: userData.password || 'password123',
      firstName: userData.firstName || userData.nombre || '',
      lastName: userData.lastName || userData.apellido || '',
      phoneNumber: userData.phoneNumber || userData.celular || '',
      role: userData.role || 'OWNER',
    };
    const data = await apiClient.post('/auth/register', payload);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

export async function editUserApi(id, userData) {
  try {
    const data = await apiClient.put(`/users/${id}`, userData);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

// Aliases for compatibility
export const getUsersApi = getAllUsersApi;
export const getUsuarios = getAllUsersApi;
export const getUsuarioById = getUserByIdApi;
export const updateUsuarioHabilitado = toggleUserEnableApi;
export const deleteUsuario = deleteUserApi;


