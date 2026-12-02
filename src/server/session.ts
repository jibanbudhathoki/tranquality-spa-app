import 'server-only';

import { cookies } from 'next/headers';
import { ApiError } from './http';

const SESSION_COOKIE = 'tq_session';
// Pending membership payment (src/server/memberships.ts). Cleared whenever the member changes.
export const PAYMENT_COOKIE = 'tq_membership_payment';
// Pending gift card payment (src/server/gift-cards.ts). Cleared whenever the member changes.
export const GIFT_CARD_PAYMENT_COOKIE = 'tq_giftcard_payment';
// IMS member tokens expire after 24 hours, so the cookie does too
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

// The IMS member token (from /getLogin) lives in an httpOnly cookie so browser JavaScript can never read it.
export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

// The member token for customer-scoped IMS calls (cart, appointments), sent as a Bearer token.
// Throws 401 when logged out.
export async function requireSessionToken(message = 'Please log in to book.'): Promise<string> {
  const token = await getSessionToken();
  if (!token) throw new ApiError(message, 401);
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
  const store = await cookies();
  store.set(SESSION_COOKIE, token, COOKIE_OPTIONS);
  store.delete(PAYMENT_COOKIE);
  store.delete(GIFT_CARD_PAYMENT_COOKIE);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(PAYMENT_COOKIE);
  store.delete(GIFT_CARD_PAYMENT_COOKIE);
}
