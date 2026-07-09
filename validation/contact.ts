import { z } from 'zod';

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'Please enter your first name.'),
  lastName: z.string().trim().min(1, 'Please enter your last name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phoneNumber: z.string().trim().min(1, 'Please enter your phone number.'),
  message: z.string().trim().min(1, 'Please enter your message.'),
});

export type ContactSchema = z.infer<typeof contactSchema>;
