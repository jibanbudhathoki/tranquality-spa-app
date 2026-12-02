import { giftCardSchema, GiftCardSchema } from '@/schemas/gift-card.schema';
import { validateWithSchema } from './base.service';

class GiftCardService {
  validateGiftCardPayload(payload: unknown): GiftCardSchema {
    return validateWithSchema<GiftCardSchema>(giftCardSchema, payload);
  }
}

export const giftCardService = new GiftCardService();
export const validateGiftCardPayload = giftCardService.validateGiftCardPayload.bind(giftCardService);
