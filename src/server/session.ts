import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE = 'tq_session';
const CUSTOMER_COOKIE = 'tq_customer';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

// The CMS access token lives in an httpOnly cookie so browser JavaScript can never read it.
export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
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
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(CUSTOMER_COOKIE);
}

// --- Booking customer id (Appointment Service customer, e.g. "TSLPA1587") ---
// Stored as "<id>.<hmac>", signed with SESSION_SECRET and bound to the current session token,
// so an edited cookie (someone else's id) or one copied from another session is rejected.

function signCustomerId(customerId: string, sessionToken: string): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error('SESSION_SECRET must be set');
  return createHmac('sha256', secret).update(`${customerId}:${sessionToken}`).digest('base64url');
}

export async function setBookingCustomerId(customerId: string, sessionToken: string) {
  (await cookies()).set(CUSTOMER_COOKIE, `${customerId}.${signCustomerId(customerId, sessionToken)}`, COOKIE_OPTIONS);
}

export async function getBookingCustomerId(sessionToken: string): Promise<string | undefined> {
  const value = (await cookies()).get(CUSTOMER_COOKIE)?.value;
  if (!value) return undefined;

  const separator = value.lastIndexOf('.');
  const customerId = value.slice(0, separator);
  const signature = Buffer.from(value.slice(separator + 1));
  const expected = Buffer.from(signCustomerId(customerId, sessionToken));
  return separator > 0 && signature.length === expected.length && timingSafeEqual(signature, expected)
    ? customerId
    : undefined;
}

export async function clearBookingCustomerId() {
  (await cookies()).delete(CUSTOMER_COOKIE);
}
