export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

type RequestOptions = RequestInit & {
  token?: string | null;
};

export async function apiFetch<T>(
  path: string,
  { token, headers, ...options }: RequestOptions = {}
): Promise<T> {
  // Wraps fetch so components always send JSON + optional bearer token.
  const requestHeaders = new Headers(headers);
  if (!(options.body instanceof FormData)) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  if (token) {
    requestHeaders.set('Authorization', `Bearer ${token}`);
  }

  const isAbsoluteUrl = /^https?:\/\//i.test(path);
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  const url = isAbsoluteUrl
    ? path
    : `${base ?? ''}${path.startsWith('/') ? path : `/${path}`}`;

  const response = await fetch(url, {
    ...options,
    headers: requestHeaders,
  });

  if (!response.ok) {
    let details: unknown = null;
    try {
      details = await response.json();
    } catch {
      // Ignore JSON parse errors
    }

    const message =
      (typeof details === 'object' && details && 'message' in details
        ? String((details as { message: unknown }).message)
        : response.statusText) || 'Error de la API';

    throw new ApiError(message, response.status, details);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
