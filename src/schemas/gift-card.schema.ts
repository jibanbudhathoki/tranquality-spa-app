import { z } from 'zod';

export const giftCardSchema = z.object({
  customAmount: z.string().trim().transform((value) => Number(value)).refine(
    (value) => !Number.isNaN(value) && value >= 500,
    {
      message: 'Please enter a valid gift amount (Minimum NRs. 500).',
    }
  ),
  recipientName: z.string().trim().min(1, 'Please enter a recipient name.'),
  recipientEmail: z.string().trim().email('Please enter a valid email address.'),
  recipientPhone: z.string().trim().optional(),
  selectedOccasion: z.number().optional(),
});

export type GiftCardSchema = z.infer<typeof giftCardSchema>;
