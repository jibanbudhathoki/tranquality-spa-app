import 'server-only';

import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import QRCode from 'qrcode';
import { ApiError, createApiClient } from './http';

// Fonepay dynamic QR, shared by membership and gift card purchases:
// GET /v8/api/EPayment/v1/getFonePayQr/{guid}/{amount} and getFonePayQrStatus/{guid}.
// Both need the member's Bearer token plus the member (Login API) key, sent as "apikey" like the Points API.
// Same IMS server as the Appointment Service, so the base URL defaults to APPOINTMENT_API_URL with
// "/appointmentservice" swapped for "/EPayment/v1"; set EPAYMENT_API_URL to override.

const rawEPaymentFetch = createApiClient({
  name: 'EPayment API',
  baseUrlEnv: 'EPAYMENT_API_URL',
  apiKeyEnv: 'MEMBER_API_KEY',
  apiKeyHeader: 'apikey',
  baseUrl: () => {
    if (process.env.EPAYMENT_API_URL) return process.env.EPAYMENT_API_URL;
    const appointmentUrl = process.env.APPOINTMENT_API_URL;
    return appointmentUrl ? new URL('../EPayment/v1', `${appointmentUrl.replace(/\/$/, '')}/`).toString() : undefined;
  },
});

export interface ImsEnvelope<T> {
  result: T;
  IsSuccess?: boolean;
  status?: string;
  Message?: string | null;
}

async function ePaymentFetch<T>(path: string, token: string, debugLabel?: string): Promise<T> {
  const response = await rawEPaymentFetch<ImsEnvelope<T>>(path, { token, cache: 'no-store', debugLabel });
  // A 200 can still carry status "error"; the HTTP errors are thrown (and logged) by the client
  if (response?.status !== 'ok' || response.IsSuccess === false) {
    const message =
      response?.Message ?? (typeof response?.result === 'string' ? response.result : `EPayment ${path} failed`);
    console.error(`[EPayment API] ${path} returned an error envelope:`, JSON.stringify(response));
    throw new ApiError(message, 400);
  }
  return response.result;
}

// "WebPos Api Error. \nBadRequest : \"Member information does not match.\"" -> "Member information does not match."
export function imsReason(message: string): string {
  const reason = message.replace(/^[\s\S]*?BadRequest\s*:\s*/i, '').replace(/^"|"$/g, '').trim();
  return reason || message.trim();
}

// TESTING ONLY: a fixed amount (e.g. "1") to charge through Fonepay instead of the real price.
// Leave the variable unset in production.
export function testAmount(envName: string): number | undefined {
  const value = process.env[envName]?.trim();
  if (!value) return undefined;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : undefined;
}

// Fonepay amounts: plain number, at most 2 decimals ("322050", "1.05")
const formatAmount = (amount: number) => String(Math.round(amount * 100) / 100);

interface FonePayQrResult {
  qrString: string;
  traceId: string;
  socketEndpoint?: string;
}

// A new Fonepay QR for `amount`: the guid to check its status with, and the QR as a PNG data URL
export async function createFonepayQr(token: string, amount: number): Promise<{ guid: string; qrImage: string }> {
  const guid = randomUUID();
  const qr = await ePaymentFetch<FonePayQrResult>(`/getFonePayQr/${guid}/${formatAmount(amount)}`, token);
  if (!qr?.qrString) throw new ApiError('Could not create the payment QR. Please try again.', 502);
  return { guid, qrImage: await QRCode.toDataURL(qr.qrString, { type: 'image/png', margin: 1, width: 360 }) };
}

// getFonePayQrStatus: 400 while unpaid; once paid it answered 200 with a bare reference number as the result
// (seen 2026-12-01: "1445985244"). An object result is also handled (status field + reference field) in case
// IMS changes the shape.
const PAID = /^(success|successful|paid|completed?|approved)$/i;
const FAILED = /^(fail(ed|ure)?|cancell?ed|declined|rejected|expired|error|pending)$/i;
const REFERENCE_KEY = /ref|prn|trace|txn|transaction/i;

export type FonepayPaymentState = 'pending' | 'paid' | 'failed';

export interface PaymentStatus {
  state: FonepayPaymentState;
  reference?: string; // Fonepay payment reference
}

function mapPaymentStatus(result: unknown): PaymentStatus {
  console.info('[epayment] getFonePayQrStatus result:', JSON.stringify(result));

  if (typeof result === 'string' || typeof result === 'number') {
    const value = String(result).trim();
    if (!value) return { state: 'pending' };
    if (FAILED.test(value)) return { state: /pending/i.test(value) ? 'pending' : 'failed' };
    if (PAID.test(value)) return { state: 'paid' };
    return { state: 'paid', reference: value }; // a bare reference number = paid
  }

  if (result && typeof result === 'object') {
    const entries = Object.entries(result as Record<string, unknown>);
    const statuses = entries
      .filter(([key, value]) => /status/i.test(key) && typeof value === 'string')
      .map(([, value]) => (value as string).trim());
    const referenceEntry = entries.find(
      ([key, value]) => REFERENCE_KEY.test(key) && (typeof value === 'string' || typeof value === 'number') && String(value).trim(),
    );
    const reference = referenceEntry ? String(referenceEntry[1]).trim() : undefined;
    if (statuses.some((v) => PAID.test(v))) return { state: 'paid', reference };
    if (statuses.some((v) => /^pending$/i.test(v))) return { state: 'pending' };
    if (statuses.some((v) => FAILED.test(v))) return { state: 'failed' };
  }
  return { state: 'pending' };
}

// The QR's payment status. IMS answers 400 { result: null, Message: "failed" } until it is paid, which is
// reported as pending; 401, 5xx and timeouts are thrown.
export async function getFonepayStatus(token: string, guid: string, logLabel: string): Promise<PaymentStatus> {
  try {
    return mapPaymentStatus(
      await ePaymentFetch<unknown>(`/getFonePayQrStatus/${encodeURIComponent(guid)}`, token, `${logLabel} confirm: getFonePayQrStatus`),
    );
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 400)) throw error;
    console.warn(`[${logLabel}] payment not confirmed by getFonePayQrStatus:`, error.message, guid);
    return { state: 'pending' };
  }
}

// ---------------------------------------------------------------------------------------------------------
// A pending payment lives in a signed httpOnly cookie, so the browser can't swap what is being bought or its
// amount after paying. session.ts clears these cookies on login/logout so they can't be claimed by another member.

export const PAYMENT_WINDOW_MS = 10 * 60 * 1000; // how long the site waits for the QR to be paid

function sign(purpose: string, value: string): string {
  const secret = process.env.APPOINTMENT_API_KEY;
  if (!secret) throw new ApiError('APPOINTMENT_API_KEY must be set');
  return createHmac('sha256', `${purpose}:${secret}`).update(value).digest('base64url');
}

export async function saveSignedCookie(name: string, purpose: string, data: unknown) {
  const value = Buffer.from(JSON.stringify(data)).toString('base64url');
  (await cookies()).set(name, `${value}.${sign(purpose, value)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60, // kept past the payment window so a payment made at the last second can still be confirmed
  });
}

export async function readSignedCookie<T>(name: string, purpose: string): Promise<T | null> {
  const raw = (await cookies()).get(name)?.value;
  const [value, signature] = raw?.split('.') ?? [];
  if (!value || !signature) return null;
  const expected = Buffer.from(sign(purpose, value));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    return JSON.parse(Buffer.from(value, 'base64url').toString()) as T;
  } catch {
    return null;
  }
}
