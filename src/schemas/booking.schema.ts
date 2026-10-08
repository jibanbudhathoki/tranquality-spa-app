import { z } from 'zod';

export const bookingSchema = z.object({
  fullName: z.string().trim().min(1, 'Please enter your full name for calendar tracking.'),
  phone: z.string().trim().min(8, 'Please enter a valid mobile phone contact link.'),
  email: z.string().trim().email('Please specify a valid email address.'),
});

export type BookingSchema = z.infer<typeof bookingSchema>;
