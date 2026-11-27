import { clearSession } from '@/server/session';

// The IMS member API has no logout endpoint; its token expires on its own (24h), so just drop our cookie.
export async function POST() {
  await clearSession();
  return Response.json({ ok: true });
}
