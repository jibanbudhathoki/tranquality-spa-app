import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { GiftCardInput } from '@/schemas/gift-card.schema';
import { GiftCardPayment, GiftCardPurchaseResult } from '@/types/gift-card.types';

// Step 1: check the details and get a Fonepay QR for the gift card
export const createGiftCardPayment = async (payload: GiftCardInput): Promise<GiftCardPayment> => {
  const response = await api.post<GiftCardPayment>(ENDPOINTS.giftCardPayment.create, payload);
  return response.data;
};

// Step 2: once paid, create the gift card in IMS
export const confirmGiftCardPayment = async (): Promise<GiftCardPurchaseResult> => {
  const response = await api.post<GiftCardPurchaseResult>(ENDPOINTS.giftCardPayment.confirm);
  return response.data;
};
