import 'server-only';

import { cookies } from 'next/headers';
import { GiftCardSchema } from '@/schemas/gift-card.schema';
import { GiftCardPayment, GiftCardPurchaseResult } from '@/types/gift-card.types';
import { appointmentServiceFetch } from './appointment-service';
import {
  createFonepayQr,
  getFonepayStatus,
  ImsEnvelope,
  imsReason,
  PAYMENT_WINDOW_MS,
  readSignedCookie,
  saveSignedCookie,
  testAmount,
} from './fonepay';
import { ApiError } from './http';
import { GIFT_CARD_PAYMENT_COOKIE } from './session';

// Today in Nepal as yyyy-MM-dd (the spa's calendar, whatever the server's time zone)
export function todayInNepal(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kathmandu' }).format(new Date());
}

// TESTING ONLY: GIFT_CARD_TEST_PRICE (e.g. "1") is charged through Fonepay instead of the gift card's value.
// The real value is still shown and sent to PurchaseGiftCard. Leave unset in production.
const chargeFor = (amount: number) => testAmount('GIFT_CARD_TEST_PRICE') ?? amount;

// The card being paid for, kept in a signed httpOnly cookie between the QR and the confirmation
interface PendingGiftCard {
  guid: string;
  card: GiftCardSchema;
  amount: number; // charged through Fonepay
  expiresAt: number;
}

const PAYMENT_PURPOSE = 'giftcard-payment';

const savePending = (pending: PendingGiftCard) => saveSignedCookie(GIFT_CARD_PAYMENT_COOKIE, PAYMENT_PURPOSE, pending);
const readPending = () => readSignedCookie<PendingGiftCard>(GIFT_CARD_PAYMENT_COOKIE, PAYMENT_PURPOSE);

async function clearPending() {
  (await cookies()).delete(GIFT_CARD_PAYMENT_COOKIE);
}

// Step 1: a Fonepay QR for the gift card's value (or the test price)
export async function createGiftCardPayment(token: string, card: GiftCardSchema): Promise<GiftCardPayment> {
  if (card.sendOn < todayInNepal()) throw new ApiError('The delivery date cannot be in the past.', 400);

  const amount = chargeFor(card.amount);
  const { guid, qrImage } = await createFonepayQr(token, amount);
  const expiresAt = Date.now() + PAYMENT_WINDOW_MS;
  await savePending({ guid, card, amount, expiresAt });

  return { amount, cardAmount: card.amount, qrImage, expiresAt: new Date(expiresAt).toISOString() };
}

// Step 2: the buyer clicks "Confirm payment". Check the QR once and, if paid, create the gift card in IMS:
// POST /PurchaseGiftCard (Bearer member token)
// { recipientName, recipientEmail, recipientMobile, amount, occasion, message, sendOn: "2026-12-15T00:00:00Z" }
export async function confirmGiftCardPayment(token: string): Promise<GiftCardPurchaseResult> {
  const pending = await readPending();
  if (!pending) throw new ApiError('No gift card payment is in progress. Please generate a new QR code.', 404);

  const status = await getFonepayStatus(token, pending.guid, 'gift card');
  if (status.state !== 'paid') {
    throw new ApiError(
      status.state === 'failed'
        ? 'This payment didn’t go through. Please generate a new QR code and try again.'
        : 'Payment not received yet. Please confirm again in a moment, or contact our administrator if you have already paid.',
      409,
    );
  }
  const reference = status.reference ?? 'not returned';

  const { card } = pending;
  const body = {
    recipientName: card.recipientName,
    recipientEmail: card.recipientEmail,
    recipientMobile: card.recipientMobile,
    amount: card.amount,
    occasion: card.occasion,
    message: card.message,
    sendOn: `${card.sendOn}T00:00:00Z`,
  };
  const purchaseFailed = (reason: string, detail: unknown) => {
    console.error('[gift card] PurchaseGiftCard failed after payment', reference, 'Sent:', JSON.stringify(body), 'Got:', JSON.stringify(detail));
    return new ApiError(
      `Your payment was received (reference ${reference}) but we couldn’t create the gift card: ${reason} Please contact our administrator.`,
      409, // < 500 so errorResponse() shows this message
    );
  };

  let response: Partial<ImsEnvelope<unknown>> & { isSuccess?: boolean } | null;
  try {
    response = await appointmentServiceFetch<Partial<ImsEnvelope<unknown>> & { isSuccess?: boolean }>('/PurchaseGiftCard', {
      method: 'POST',
      cache: 'no-store',
      token,
      json: body,
      debugLabel: 'gift card confirm: PurchaseGiftCard',
    });
  } catch (error) {
    if (error instanceof ApiError && error.status && error.status < 500) {
      throw purchaseFailed(imsReason(error.message), { status: error.status, message: error.message });
    }
    throw error;
  }
  console.info('[gift card] PurchaseGiftCard response:', JSON.stringify(response), 'payment reference', reference);
  // A 200 can still carry a failure
  if (response && typeof response === 'object' && (response.status === 'error' || response.IsSuccess === false || response.isSuccess === false)) {
    const reason = typeof response.result === 'string' ? imsReason(response.result) : response.Message ?? 'unknown error.';
    throw purchaseFailed(reason, response);
  }
  await clearPending();

  return {
    amount: card.amount,
    occasion: card.occasion,
    recipientName: card.recipientName,
    recipientEmail: card.recipientEmail,
    sendOn: card.sendOn,
    reference,
  };
}
