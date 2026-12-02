import { z } from 'zod';
import { GIFT_CARD_MAX_AMOUNT, GIFT_CARD_MIN_AMOUNT, OCCASIONS } from '@/data/gift-card.data';

const emptyToUndefined = (value: unknown) => (typeof value === 'string' && value.trim() === '' ? undefined : value);

// The gift card form (every field required), also checked again server-side before creating the payment
export const giftCardSchema = z.object({
  amount: z.preprocess(
    (value) => (typeof value === 'string' ? (value.trim() === '' ? undefined : Number(value.replace(/,/g, ''))) : value),
    z
      .number({ error: 'Please enter a gift card amount.' })
      .int('Please enter a whole amount in rupees.')
      .min(GIFT_CARD_MIN_AMOUNT, `The minimum gift card amount is Rs ${GIFT_CARD_MIN_AMOUNT.toLocaleString('en-IN')}.`)
      .max(GIFT_CARD_MAX_AMOUNT, `The maximum gift card amount is Rs ${GIFT_CARD_MAX_AMOUNT.toLocaleString('en-IN')}.`),
  ),
  occasion: z.enum(OCCASIONS, { error: 'Please choose an occasion.' }),
  recipientName: z.string().trim().min(1, 'Please enter a recipient name.').max(100),
  recipientEmail: z.email('Please enter a valid email address.').trim(),
  recipientMobile: z.preprocess(
    emptyToUndefined,
    z.string({ error: 'Please enter the recipient’s phone number.' }).trim().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number.'),
  ),
  message: z.preprocess(
    emptyToUndefined,
    z.string({ error: 'Please write a message for the recipient.' }).trim().max(500, 'Please keep the message under 500 characters.'),
  ),
  sendOn: z.iso.date('Please choose a delivery date.'), // yyyy-MM-dd
});

export type GiftCardSchema = z.infer<typeof giftCardSchema>;
export type GiftCardInput = z.input<typeof giftCardSchema>;
