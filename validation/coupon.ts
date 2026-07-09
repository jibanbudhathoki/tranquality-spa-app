import { z } from 'zod';

export const couponSchema = z.object({
  couponCode: z.string().trim().min(1, 'Please enter a coupon code.'),
});

export type CouponSchema = z.infer<typeof couponSchema>;
