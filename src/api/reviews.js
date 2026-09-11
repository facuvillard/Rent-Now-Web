import apiClient from './client';

export async function getReviewsByComplexApi(complexId) {
  try {
    const data = await apiClient.get(`/reviews/complex/${complexId}`);
    return { status: 'OK', data: data || [] };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err, data: [] };
  }
}

export async function createReviewApi(reviewData) {
  try {
    const data = await apiClient.post('/reviews', reviewData);
    return { status: 'OK', data };
  } catch (err) {
    return { status: 'ERROR', message: err.message, error: err };
  }
}

// Aliases for compatibility
export const getValoracionesByComplejoId = getReviewsByComplexApi;
export const createValoracion = createReviewApi;
