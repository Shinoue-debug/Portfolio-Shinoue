const API = import.meta.env.VITE_API_URL ?? '/api';
const BACKEND = import.meta.env.VITE_BACKEND_URL ?? '';

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

function xsrfToken(): string | null {
  const m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

async function ensureCsrf() {
  if (xsrfToken()) return;
  await fetch(`${BACKEND}/sanctum/csrf-cookie`, { credentials: 'include' });
}

export async function request<T>(
  path: string,
  options: RequestInit & { json?: unknown } = {},
): Promise<T> {
  const method = (options.method ?? 'GET').toUpperCase();
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  let body = options.body;
  if (options.json !== undefined) {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(options.json);
  }

  if (method !== 'GET' && method !== 'HEAD') {
    await ensureCsrf();
    const token = xsrfToken();
    if (token) headers.set('X-XSRF-TOKEN', token);
  }

  let res: Response;
  try {
    res = await fetch(`${API}${path}`, { ...options, method, headers, body, credentials: 'include' });
  } catch {
    throw new ApiError('Le serveur est injoignable. Vérifie ta connexion et réessaie.', 0);
  }

  if (res.status === 204) return undefined as T;
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(payload?.message ?? 'Une erreur est survenue.', res.status, payload?.errors);
  }
  return payload as T;
}

export const api = {
  get: <T>(path: string, signal?: AbortSignal) => request<T>(path, { signal }),
  post: <T>(path: string, json?: unknown) => request<T>(path, { method: 'POST', json }),
  put: <T>(path: string, json?: unknown) => request<T>(path, { method: 'PUT', json }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  upload: <T>(path: string, form: FormData) => request<T>(path, { method: 'POST', body: form }),
};
