import 'server-only';

import { cookies } from 'next/headers';
import {
  MembershipPayment,
  MembershipTier,
  MembershipTierResponse,
  MembershipUpgradeResult,
} from '@/types/membership.types';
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
import { PAYMENT_COOKIE } from './session';

const TIERS_REVALIDATE_SECONDS = 60 * 60;

// ---------------------------------------------------------------------------------------------------------
// Tiers: GET /appointmentservice/GetMembershipTiers (API key only, bare array)

// TESTING ONLY: MEMBERSHIP_TEST_PRICE (e.g. "1") is charged through Fonepay instead of the tier's price, and
// makes every tier purchasable. The real price is still shown; UpgradeMembershipTier gets the charged amount.
// Leave unset in production.
const testPrice = () => testAmount('MEMBERSHIP_TEST_PRICE');

function mapTier(tier: MembershipTierResponse): MembershipTier {
  const override = testPrice();
  const price = Number(tier.price) || 0;
  return {
    id: tier.id,
    name: tier.tierName.replace(/\s+/g, ' ').trim(),
    categoryId: tier.memCatID?.trim() || undefined,
    category: tier.categoryName?.trim() || undefined,
    subCategoryId: tier.memSubCatID?.trim() || undefined,
    subCategory: tier.subCategoryName?.trim() || undefined,
    validityMonths: Number(tier.validityMonths) || 0,
    price,
    chargeAmount: override ?? price,
    purchasable: override !== undefined || price > 0,
  };
}

// Tiers that can be shown: placeholders such as "SchemeN" have no category and no validity.
// Priced tiers come first. Returns [] when the API is unreachable so pages still render.
export async function getMembershipTiers(): Promise<MembershipTier[]> {
  try {
    const raw = await appointmentServiceFetch<MembershipTierResponse[]>('/GetMembershipTiers', {
      next: { revalidate: TIERS_REVALIDATE_SECONDS, tags: ['membership-tiers'] },
    });
    return raw
      .map(mapTier)
      .filter((tier) => tier.category && tier.validityMonths > 0)
      // Tiers with a real price first, then other purchasable ones (only while a test price is set)
      .sort((a, b) => Number(b.price > 0) - Number(a.price > 0) || Number(b.purchasable) - Number(a.purchasable));
  } catch (error) {
    console.error('Failed to load membership tiers', error);
    return [];
  }
}

export async function getMembershipTier(id: string): Promise<MembershipTier | null> {
  return (await getMembershipTiers()).find((tier) => tier.id === id) ?? null;
}

// ---------------------------------------------------------------------------------------------------------
// Fonepay QR + status checks live in fonepay.ts (shared with gift cards).

// UpgradeMembershipTier goes through the Appointment Service client: its ApiKey plus the member's Bearer token.

// ---------------------------------------------------------------------------------------------------------
// The pending payment lives in a signed httpOnly cookie, so the browser can't swap the tier or amount after
// paying. It is cleared on login/logout (see session.ts) so it can't be claimed by another member.

interface PendingPayment {
  guid: string;
  tierId: string;
  amount: number; // charged through Fonepay, and sent to UpgradeMembershipTier
  expiresAt: number;
}

const PAYMENT_PURPOSE = 'membership-payment';

const savePendingPayment = (payment: PendingPayment) => saveSignedCookie(PAYMENT_COOKIE, PAYMENT_PURPOSE, payment);
const readPendingPayment = () => readSignedCookie<PendingPayment>(PAYMENT_COOKIE, PAYMENT_PURPOSE);

export async function clearPendingPayment() {
  (await cookies()).delete(PAYMENT_COOKIE);
}

// Step 1: a Fonepay QR for the tier's IMS price (never a price from the browser)
export async function createMembershipPayment(token: string, tierId: string): Promise<MembershipPayment> {
  const tier = await getMembershipTier(tierId);
  if (!tier) throw new ApiError('This membership is no longer available.', 404);
  if (!tier.purchasable) throw new ApiError('This membership can’t be bought online. Please contact us.', 400);

  const { guid, qrImage } = await createFonepayQr(token, tier.chargeAmount);

  const expiresAt = Date.now() + PAYMENT_WINDOW_MS;
  await savePendingPayment({ guid, tierId: tier.id, amount: tier.chargeAmount, expiresAt });

  return {
    tierId: tier.id,
    amount: tier.chargeAmount,
    qrImage,
    expiresAt: new Date(expiresAt).toISOString(),
  };
}

// Step 2: the member clicks "Confirm payment". Check the QR once and, if paid, upgrade the tier in IMS.
export async function confirmMembershipPayment(token: string): Promise<MembershipUpgradeResult> {
  const payment = await readPendingPayment();
  if (!payment) {
    throw new ApiError('No membership payment is in progress. Please generate a new QR code.', 404);
  }

  // 1. Payment status. IMS answers 400 { result: null, Message: "failed" } until the QR is paid, and
  //    200 with the Fonepay reference ("1445985244") once it is.
  const status = await getFonepayStatus(token, payment.guid, 'membership');

  // Stop here unless the payment is successful; the membership is only activated for a confirmed payment
  if (status.state !== 'paid') {
    throw new ApiError(
      status.state === 'failed'
        ? 'This payment didn’t go through. Please generate a new QR code and try again.'
        : 'Payment not received yet. Please confirm again in a moment, or contact our administrator if you have already paid.',
      409,
    );
  }

  // 2. Payment confirmed: activate the membership. paymentReferenceNumber must be the reference number the
  //    status check returned; without one the upgrade isn't attempted.
  const reference = status.reference;
  if (!reference) {
    console.error('[membership] getFonePayQrStatus reported paid without a reference number', JSON.stringify(payment));
    throw new ApiError(
      'Your payment was received but we couldn’t get its reference number. Please contact our administrator.',
      409,
    );
  }
  // amount = what the QR was created for and the member paid (Rs 1 while MEMBERSHIP_TEST_PRICE=1)
  const body = { upgradedMembershipTierId: payment.tierId, paymentReferenceNumber: reference, amount: payment.amount };
  const upgradeFailed = (reason: string, detail: unknown) => {
    console.error('[membership] UpgradeMembershipTier failed. Sent:', JSON.stringify(body), 'Got:', JSON.stringify(detail));
    return new ApiError(
      `Your payment was received (reference ${reference}) but we couldn’t activate the membership: ${reason} Please contact our administrator.`,
      409, // < 500 so errorResponse() shows this message
    );
  };

  let response: Partial<ImsEnvelope<unknown>> | null;
  try {
    response = await appointmentServiceFetch<Partial<ImsEnvelope<unknown>> | null>('/UpgradeMembershipTier', {
      method: 'POST',
      token,
      cache: 'no-store',
      json: body,
      debugLabel: 'membership confirm: UpgradeMembershipTier',
    });
  } catch (error) {
    if (error instanceof ApiError && error.status && error.status < 500) {
      throw upgradeFailed(imsReason(error.message), { status: error.status, message: error.message });
    }
    throw error;
  }
  console.info('[membership] UpgradeMembershipTier response:', JSON.stringify(response), 'for', JSON.stringify(body));
  // A 200 can still carry status "error"
  if (response && typeof response === 'object' && (response.status === 'error' || response.IsSuccess === false)) {
    const reason = typeof response.result === 'string' ? imsReason(response.result) : response.Message ?? 'unknown error.';
    throw upgradeFailed(reason, response);
  }
  await clearPendingPayment();

  const tier = await getMembershipTier(payment.tierId);
  return { tierId: payment.tierId, tierName: tier?.name ?? payment.tierId, amount: payment.amount, reference };
}
