import 'server-only';

import { ApiError, ApiRequestInit, createApiClient } from './http';

// IMS member API (".../v8/api/Login"): customer register (+ OTP), login, member details and password change.
// Same IMS server as the Appointment Service, but with its own API key (sent as "apikey").
const rawMemberFetch = createApiClient({
  name: 'Member API',
  baseUrlEnv: 'MEMBER_API_URL',
  apiKeyEnv: 'MEMBER_API_KEY',
  apiKeyHeader: 'apikey',
});

// IMS loyalty points (".../v8/api/Points/v1"), next to the member API on the same server. Defaults to
// MEMBER_API_URL with "/Login" swapped for "/Points/v1"; set POINTS_API_URL to override.
const rawPointsFetch = createApiClient({
  name: 'Points API',
  baseUrlEnv: 'POINTS_API_URL',
  apiKeyEnv: 'MEMBER_API_KEY',
  apiKeyHeader: 'apikey',
  baseUrl: () => {
    if (process.env.POINTS_API_URL) return process.env.POINTS_API_URL;
    const memberUrl = process.env.MEMBER_API_URL;
    return memberUrl ? new URL('../Points/v1', `${memberUrl.replace(/\/$/, '')}/`).toString() : undefined;
  },
});

// Every response is { status: "ok" | "error", result }. Errors normally come back as 400, but treat a
// 200 with status "error" the same way.
export interface MemberResponse<T> {
  status: 'ok' | 'error';
  result: T;
}

function checked(name: string, request: typeof rawMemberFetch) {
  return async function <T>(path: string, init?: ApiRequestInit): Promise<MemberResponse<T>> {
    const response = await request<MemberResponse<T>>(path, init);
    if (response?.status !== 'ok') {
      const message = typeof response?.result === 'string' ? response.result : `${name} ${path} failed`;
      throw new ApiError(message, 400);
    }
    return response;
  };
}

export const memberFetch = checked('Member API', rawMemberFetch);
export const pointsFetch = checked('Points API', rawPointsFetch);

// The IMS company id, sent as ?companyid= on register/OTP and in the login body
export function getCompanyId(): string {
  const companyId = process.env.IMS_COMPANY_ID;
  if (!companyId) throw new ApiError('IMS_COMPANY_ID must be set');
  return companyId;
}
