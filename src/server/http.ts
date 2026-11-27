import 'server-only';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly errors?: Record<string, string[] | string>, // Laravel-style field errors (422); some CMS endpoints send a plain string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Fail fast when a backend hangs (it otherwise blocks page renders and the production build)
const REQUEST_TIMEOUT_MS = 15_000;

export type ApiRequestInit = Omit<RequestInit, 'body'> & {
  next?: { revalidate?: number | false; tags?: string[] };
  json?: unknown; // sent as application/json
  form?: Record<string, string | Blob | undefined>; // sent as multipart/form-data (undefined values are skipped)
  token?: string; // sent as Authorization: Bearer
};

interface ApiClientConfig {
  name: string;
  baseUrlEnv: string;
  apiKeyEnv: string;
  apiKeyHeader: string;
  baseUrl?: () => string | undefined; // derive the base URL instead of reading baseUrlEnv directly
}

// One client per provider. Each reads only its own URL/key env vars and sends its own key header.
export function createApiClient({ name, baseUrlEnv, apiKeyEnv, apiKeyHeader, baseUrl: resolveBaseUrl }: ApiClientConfig) {
  return async function request<T>(path: string, { json, form, token, headers, ...init }: ApiRequestInit = {}): Promise<T> {
    const baseUrl = resolveBaseUrl ? resolveBaseUrl() : process.env[baseUrlEnv];
    const apiKey = process.env[apiKeyEnv];
    if (!baseUrl || !apiKey) {
      throw new ApiError(`${baseUrlEnv} and ${apiKeyEnv} must be set`);
    }

    let body: BodyInit | undefined;
    if (json !== undefined) {
      body = JSON.stringify(json);
    } else if (form) {
      body = new FormData();
      for (const [key, value] of Object.entries(form)) if (value !== undefined) body.append(key, value);
    }

    let response: Response;
    try {
      response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
        ...init,
        signal: init.signal ?? AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        body,
        headers: {
          Accept: 'application/json',
          ...(json !== undefined && { 'Content-Type': 'application/json' }),
          [apiKeyHeader]: apiKey,
          ...(token && { Authorization: `Bearer ${token}` }),
          ...headers,
        },
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'TimeoutError') {
        throw new ApiError(`${name} ${path} timed out after ${REQUEST_TIMEOUT_MS / 1000}s`, 504);
      }
      throw error;
    }

    const data = await response.json().catch(() => undefined);

    if (!response.ok) {
      // CMS errors use { message }, Appointment Service errors use { result: "Invalid Customer" }
      const message = data?.message ?? (typeof data?.result === 'string' ? data.result : undefined);
      // An expired or rejected member token is a bare 401 (no body)
      const fallback =
        response.status === 401 && token
          ? 'Your session has expired. Please log in again.'
          : `${name} ${path} failed with ${response.status}`;
      throw new ApiError(message ?? fallback, response.status, data?.errors);
    }

    return data as T;
  };
}
