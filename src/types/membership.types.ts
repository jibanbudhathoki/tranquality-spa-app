// Membership tier as returned by GET /appointmentservice/GetMembershipTiers (a bare array).
export interface MembershipTierResponse {
  id: string; // "MemType001", "SchemeA" — sent back as upgradedMembershipTierId
  tierName: string;
  memCatID?: string;
  memSubCatID?: string;
  validityMonths: number;
  mcode?: string;
  price: number; // 0 when no price is set in IMS
  categoryName?: string; // "Club Membership"
  subCategoryName?: string; // "Couple Membership"
}

export interface MembershipTier {
  id: string;
  name: string;
  categoryId?: string; // memCatID, e.g. "MemCat002"
  category?: string; // "Club Membership"
  subCategoryId?: string; // memSubCatID, e.g. "MemSCat002"
  subCategory?: string; // "Couple Membership"
  validityMonths: number;
  price: number; // the tier's real price in IMS (0 = not set): shown on the site and sent to UpgradeMembershipTier
  chargeAmount: number; // charged through Fonepay: the price, or MEMBERSHIP_TEST_PRICE while testing
  purchasable: boolean; // can be bought online (has a price, or a test price is set)
}

// POST /api/memberships/payment
export interface MembershipPayment {
  tierId: string;
  amount: number;
  qrImage: string; // PNG data URL of the Fonepay QR
  expiresAt: string; // ISO; shown as a countdown, after which the member is offered a new QR
}

export type MembershipPaymentState = 'pending' | 'paid' | 'failed';

// POST /api/memberships/payment/confirm
export interface MembershipUpgradeResult {
  tierId: string;
  tierName: string;
  amount: number;
  reference: string;
}
