import { z } from 'zod';

export const loginSchema = z.object({
  phone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  password: z.string().trim().min(1, 'Please enter your full name associated with your account.'),
});

export const signupSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  password: z.string().trim().min(1, 'Please enter your full name in the password field as per requirement.'),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type SignupSchema = z.infer<typeof signupSchema>;
