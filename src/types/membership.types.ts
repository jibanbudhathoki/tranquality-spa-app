export interface SpaMembership {
  id: string;
  title: string;
  price: number;
  durationMonths: number;
  discountRate: string;
  benefits: string[];
  terms: string;
  badge: string;
}

export interface PurchaseMembershipPayload {
  membershipId: string;
  userId: string;
  paymentMethod: string;
  billingDetails?: {
    fullName: string;
    email: string;
    phone: string;
  };
}
