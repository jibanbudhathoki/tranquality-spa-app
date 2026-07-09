import { z } from 'zod';

export const paymentSchema = z.object({
  fullName: z.string().trim().min(1, 'Please enter your full name as shown on your ID.'),
  phone: z.string().trim().min(8, 'Please enter your mobile phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  selectedFile: z.custom<File>((value) => value instanceof File, {
    message: 'Please upload a screenshot or clear photo of your transaction receipt.',
  }),
  additionalNotes: z.string().optional(),
});

export type PaymentSchema = z.infer<typeof paymentSchema>;
