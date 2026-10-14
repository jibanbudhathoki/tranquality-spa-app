import { getCustomerProfile } from '@/server/customer';
import { ApiError } from '@/server/http';
import { errorResponse } from '@/server/route-helpers';
import { clearSession, getSessionToken } from '@/server/session';

// Current customer, or { user: null } when logged out or the token is no longer valid
export async function GET() {
  const token = await getSessionToken();
  if (!token) return Response.json({ user: null });

  try {
    return Response.json({ user: await getCustomerProfile(token) });
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      await clearSession();
      return Response.json({ user: null });
    }
    return errorResponse(err, 'Could not load your account.');
  }
}
