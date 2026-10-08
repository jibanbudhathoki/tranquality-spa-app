import { OCCASIONS } from '@/data/gift-card.data';
import { giftCardSchema, GiftCardSchema } from '@/schemas/gift-card.schema';
import { validateWithSchema } from './base.service';

class GiftCardService {
  validateGiftCardPayload(payload: unknown): GiftCardSchema {
    return validateWithSchema<GiftCardSchema>(giftCardSchema, payload);
  }

  private getOccasionLabel(selectedOccasion?: number): string {
    if (typeof selectedOccasion === 'number' && selectedOccasion >= 0 && selectedOccasion < OCCASIONS.length) {
      return OCCASIONS[selectedOccasion];
    }

    return 'Anniversary';
  }

  getGiftCardCheckoutUrl(payload: GiftCardSchema, reasonLabel?: string) {
    const queryParams = new URLSearchParams({
      name: payload.recipientName,
      email: payload.recipientEmail,
      phone: payload.recipientPhone || '',
      amount: payload.customAmount.toString(),
      reason: `Gift Card - ${reasonLabel?.trim() || this.getOccasionLabel(payload.selectedOccasion)}`,
    });

    return `/payment?${queryParams.toString()}`;
  }
}

export const giftCardService = new GiftCardService();
export const validateGiftCardPayload = giftCardService.validateGiftCardPayload.bind(giftCardService);
export const getGiftCardCheckoutUrl = giftCardService.getGiftCardCheckoutUrl.bind(giftCardService);
