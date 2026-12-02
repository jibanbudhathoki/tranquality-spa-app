// POST /api/gift-cards/payment: the Fonepay QR to pay for a gift card
export interface GiftCardPayment {
  amount: number; // charged through Fonepay (Rs 1 while GIFT_CARD_TEST_PRICE is set)
  cardAmount: number; // the gift card's value
  qrImage: string; // PNG data URL of the Fonepay QR
  expiresAt: string; // ISO; after this the buyer is offered a new QR
}

// POST /api/gift-cards/payment/confirm: the gift card IMS created once the payment was confirmed
export interface GiftCardPurchaseResult {
  amount: number; // the gift card's value
  occasion: string;
  recipientName: string;
  recipientEmail: string;
  sendOn: string; // yyyy-MM-dd
  reference: string; // Fonepay payment reference
}
