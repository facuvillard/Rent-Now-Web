import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from './generated/schema';
import { clearSession, getToken } from 'auth/session';

const apiUrl: string = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

const auth: Middleware = {
  onRequest({ request }) {
    const token = getToken();
    if (token) request.headers.set('Authorization', `Bearer ${token}`);
    return request;
  },
  onResponse({ request, response }) {
    // Un 401 con token significa sesión vencida o cuenta deshabilitada; sin token es un login fallido.
    if (response.status === 401 && request.headers.has('Authorization')) clearSession();
  },
};

export const http = createClient<paths>({
  baseUrl: apiUrl.replace(/\/api\/?$/, ''),
  fetch: (request) => globalThis.fetch(request),
});
http.use(auth);

/** Devuelve el cuerpo de la respuesta o lanza ApiError con el mensaje de la API. */
export async function unwrap<T>(call: Promise<{ data?: unknown; error?: unknown; response: Response }>): Promise<T> {
  let result;
  try {
    result = await call;
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Revisá tu conexión e intentá de nuevo.');
  }
  const { data, error, response } = result;
  if (!response.ok) {
    const body = (error ?? {}) as { message?: string; errors?: Record<string, string> };
    throw new ApiError(response.status, body.message || 'Ocurrió un error inesperado', body.errors);
  }
  return data as T;
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : 'Ocurrió un error inesperado');
