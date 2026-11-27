import 'server-only';

import { cookies } from 'next/headers';
import { ApiError } from './http';

const SESSION_COOKIE = 'tq_session';
// IMS member tokens expire after 24 hours, so the cookie does too
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

// The IMS member token (from /getLogin) lives in an httpOnly cookie so browser JavaScript can never read it.
export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

// The member token for customer-scoped IMS calls (cart, appointments), sent as a Bearer token.
// Throws 401 when logged out.
export async function requireSessionToken(): Promise<string> {
  const token = await getSessionToken();
  if (!token) throw new ApiError('Please log in to book.', 401);
  return token;
}

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: SESSION_MAX_AGE_SECONDS,
} as const;

export async function setSessionToken(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, COOKIE_OPTIONS);
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
