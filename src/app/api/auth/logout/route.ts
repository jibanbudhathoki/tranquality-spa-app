import { logoutCustomer } from '@/server/customer';
import { clearSession, getSessionToken } from '@/server/session';

export async function POST() {
  const token = await getSessionToken();
  if (token) {
    // Clear our cookie even if the CMS call fails (e.g. the token already expired)
    await logoutCustomer(token).catch((error) => console.error('CMS logout failed', error));
  }
  await clearSession();
  return Response.json({ ok: true });
}
