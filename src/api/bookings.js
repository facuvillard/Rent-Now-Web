import apiClient from './client';

export async function getBookingsByComplexApi(complexId) {
  try {
    const data = await apiClient.get(`/bookings/complex/${complexId}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getBookingsByComplexAndDateApi(complexId, date) {
  try {
    const formattedDate = typeof date === 'string' ? date : date.toISOString().split('T')[0];
    const data = await apiClient.get(`/bookings/complex/${complexId}/date?date=${formattedDate}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function getMyBookingsApi() {
  try {
    const data = await apiClient.get('/bookings/my-bookings');
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

import moment from 'moment';

const formatToLocalDateTime = (val) => {
  if (!val) return null;
  const m = moment(val);
  return m.isValid() ? m.format('YYYY-MM-DDTHH:mm:ss') : val;
};

export async function createBookingApi(bookingData) {
  try {
    const rawStart = bookingData.fechaInicio || bookingData.startTime;
    const rawEnd = bookingData.fechaFin || bookingData.endTime;

    const payload = {
      complexId: bookingData.complejo?.id || bookingData.complexId || bookingData.idComplejo,
      spaceId: bookingData.espacio?.id || bookingData.spaceId || bookingData.idEspacio,
      clientId: bookingData.cliente?.id || bookingData.clientId,
      clientName: bookingData.cliente?.nombre ? `${bookingData.cliente.nombre} ${bookingData.cliente.apellido || ''}`.trim() : (bookingData.clientName || 'Cliente'),
      clientPhone: bookingData.cliente?.celular || bookingData.clientPhone || '',
      clientEmail: bookingData.cliente?.email || bookingData.clientEmail || '',
      startTime: formatToLocalDateTime(rawStart),
      endTime: formatToLocalDateTime(rawEnd),
      bookingDate: moment(rawStart || new Date()).format('YYYY-MM-DD'),
      durationHours: bookingData.duracion || 1,
      amount: bookingData.monto || 0,
      isAppBooking: false,
    };
    const data = await apiClient.post('/bookings', payload);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}


export async function updateBookingStatusApi(id, status, reason = '') {
  try {
    const data = await apiClient.patch(`/bookings/${id}/status`, { status, reason });
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

// Aliases for compatibility
export const getReservasByComplejo = getBookingsByComplexApi;
export const getReservasByComplejoAndFecha = getBookingsByComplexAndDateApi;
export const createReserva = createBookingApi;
export const registerReservaApi = createBookingApi;
export const updateEstadoReserva = updateBookingStatusApi;
export const updateReservaState = updateBookingStatusApi;

export const updateReservaStateAndPayment = async (id, status, payment) => {
  return updateBookingStatusApi(id, status);
};

export const getReservasByWeekAndEspacio = async (espacioId, start, end) => {
  return { status: 'OK', data: [] };
};

export const getReservasByMonthAndYear = async (complejoId, month, year) => {
  return getBookingsByComplexApi(complejoId);
};

export const getAllReservasPendientesByIdComplejo = async (complejoId) => {
  const res = await getBookingsByComplexApi(complejoId);
  if (res.status === 'OK' && Array.isArray(res.data)) {
    return {
      status: 'OK',
      data: res.data.filter(b => b.status === 'PENDING'),
    };
  }
  return res;
};

export const getReservasSixWeeksAndEspacioRealTime = (espacioId, start, end, callback) => {
  if (callback) callback([]);
  return () => {};
};

export const getReservasComplejoHistorico = async (complejoId) => {
  return getBookingsByComplexApi(complejoId);
};

export const getAllReservasByDate = async (date) => {
  return { status: 'OK', data: [] };
};

export const getAllReservasByDateAndIdComplejo = async (date, idComplejo) => {
  return getBookingsByComplexApi(idComplejo);
};


