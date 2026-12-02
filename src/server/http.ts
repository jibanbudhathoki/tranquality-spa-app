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
  debugLabel?: string; // log the full request and response under this label (dev, or IMS_DEBUG=1)
};

const debugEnabled = () => process.env.NODE_ENV !== 'production' || process.env.IMS_DEBUG === '1';

// Enough of a secret to compare it with another copy (e.g. Postman's) without printing it whole
function maskSecret(value: string): string {
  return value.length <= 16 ? `*** (${value.length} chars)` : `${value.slice(0, 10)}…${value.slice(-6)} (${value.length} chars)`;
}

function maskHeader(name: string, value: string): string {
  if (/^authorization$/i.test(name)) {
    const [scheme, credential] = value.split(/\s+/, 2);
    return credential ? `${scheme} ${maskSecret(credential)}` : maskSecret(value);
  }
  return /key|secret|token|cookie/i.test(name) ? maskSecret(value) : value;
}

// Who the member token belongs to (a JWT's payload is readable; only its signature is secret)
function tokenClaims(token: string): Record<string, unknown> | string {
  try {
    const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()) as Record<string, unknown>;
    for (const key of ['exp', 'nbf', 'iat']) {
      if (typeof claims[key] === 'number') claims[key] = `${claims[key]} (${new Date((claims[key] as number) * 1000).toISOString()})`;
    }
    return claims;
  } catch {
    return 'not a readable JWT';
  }
}

interface ApiClientConfig {
  name: string;
  baseUrlEnv: string;
  apiKeyEnv: string;
  apiKeyHeader: string;
  baseUrl?: () => string | undefined; // derive the base URL instead of reading baseUrlEnv directly
}

// One client per provider. Each reads only its own URL/key env vars and sends its own key header.
export function createApiClient({ name, baseUrlEnv, apiKeyEnv, apiKeyHeader, baseUrl: resolveBaseUrl }: ApiClientConfig) {
  return async function request<T>(path: string, { json, form, token, headers, debugLabel, ...init }: ApiRequestInit = {}): Promise<T> {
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

    const url = `${baseUrl.replace(/\/$/, '')}${path}`;
    const requestHeaders = new Headers({
      Accept: 'application/json',
      ...(json !== undefined && { 'Content-Type': 'application/json' }),
      [apiKeyHeader]: apiKey,
      ...(token && { Authorization: `Bearer ${token}` }),
    });
    new Headers(headers).forEach((value, key) => requestHeaders.set(key, value));

    const debug = debugLabel && debugEnabled();
    if (debug) {
      const logged: Record<string, string> = {};
      requestHeaders.forEach((value, key) => (logged[key] = maskHeader(key, value)));
      console.info(
        `[${name}] >>> ${debugLabel} REQUEST\n` +
          JSON.stringify(
            {
              method: init.method ?? 'GET',
              url,
              headers: logged,
              body: json ?? (form ? `form fields: ${Object.keys(form).join(', ')}` : null),
              tokenClaims: token ? tokenClaims(token) : '(no token)',
            },
            null,
            2,
          ),
      );
    }

    let response: Response;
    try {
      response = await fetch(url, {
        ...init,
        signal: init.signal ?? AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        body,
        headers: requestHeaders,
      });
    } catch (error) {
      if (debug) console.error(`[${name}] <<< ${debugLabel} NO RESPONSE:`, error);
      if (error instanceof DOMException && error.name === 'TimeoutError') {
        throw new ApiError(`${name} ${path} timed out after ${REQUEST_TIMEOUT_MS / 1000}s`, 504);
      }
      throw error;
    }

    // Read as text first so a non-JSON error body can still be logged
    const text = await response.text().catch(() => '');
    let data: any; // provider-specific shapes
    try {
      data = text ? JSON.parse(text) : undefined;
    } catch {
      data = undefined;
    }

    if (debug) {
      const responseHeaders: Record<string, string> = {};
      response.headers.forEach((value, key) => (responseHeaders[key] = maskHeader(key, value)));
      console.info(
        `[${name}] <<< ${debugLabel} RESPONSE\n` +
          JSON.stringify(
            { status: `${response.status} ${response.statusText}`, headers: responseHeaders, body: text ? text.slice(0, 8000) : '(empty)' },
            null,
            2,
          ),
      );
    }

    if (!response.ok) {
      // The provider's actual error, as sent. Request bodies aren't logged (they can contain passwords).
      // CMS 5xx bodies are full debug traces, so the body is capped.
      console.error(
        `[${name}] ${init.method ?? 'GET'} ${path} -> ${response.status}`,
        text ? text.slice(0, 4000) : '(empty body)',
        // IMS explains token rejections only in this header (e.g. error_description="The audience ... is invalid")
        response.status === 401 ? `www-authenticate: ${response.headers.get('www-authenticate') ?? '(none)'}` : '',
      );
      // CMS errors use { message }; IMS errors use { result: "Invalid Customer" } or { result: null, Message: "failed" }
      const message =
        data?.message ??
        (typeof data?.result === 'string' && data.result ? data.result : undefined) ??
        (typeof data?.Message === 'string' && data.Message ? data.Message : undefined) ??
        (typeof data === 'string' && data ? data : undefined);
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
