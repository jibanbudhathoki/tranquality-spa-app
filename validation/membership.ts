import { z } from 'zod';

export const membershipPaymentSchema = z.object({
  fullName: z.string().trim().min(1, 'Please enter your full name.'),
  phone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  selectedFile: z.custom<File>((value) => value instanceof File, {
    message: 'Please upload a screenshot or photo of your payment receipt.',
  }),
  additionalNotes: z.string().optional(),
});

export type MembershipPaymentSchema = z.infer<typeof membershipPaymentSchema>;
