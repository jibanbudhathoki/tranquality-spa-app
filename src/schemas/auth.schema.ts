import { z } from 'zod';

// Mirrors the CMS password rules (checked 2026-10-14 against its validation errors)
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters.')
  .regex(/[a-z]/, 'Password must contain a lowercase letter.')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter.')
  .regex(/[0-9]/, 'Password must contain a number.')
  .regex(/[^A-Za-z0-9]/, 'Password must contain a symbol.');

const phoneSchema = z.string().trim().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number.');

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Please enter your email or phone number.'),
  password: z.string().min(1, 'Please enter your password.'),
});

export const signupSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Please enter your first name.'),
    lastName: z.string().trim().min(1, 'Please enter your last name.'),
    email: z.email('Please enter a valid email address.').trim(),
    phone: phoneSchema,
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Passwords do not match.',
    path: ['passwordConfirmation'],
  });

export const forgotPasswordSchema = z.object({
  username: z.string().trim().min(1, 'Please enter your email or phone number.'),
});

export const resetPasswordSchema = z
  .object({
    username: z.string().trim().min(1, 'Please enter your email or phone number.'),
    code: z.string().trim().min(1, 'Please enter the code we sent you.'),
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Passwords do not match.',
    path: ['passwordConfirmation'],
  });

export const profileUpdateSchema = z.object({
  firstName: z.string().trim().min(1, 'Please enter your first name.'),
  lastName: z.string().trim().min(1, 'Please enter your last name.'),
  email: z.email('Please enter a valid email address.').trim(),
  phone: phoneSchema,
  gender: z.enum(['male', 'female', 'other']).optional(),
  dob: z.iso.date('Please enter a valid date of birth.').optional(),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type SignupSchema = z.infer<typeof signupSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type ProfileUpdateSchema = z.infer<typeof profileUpdateSchema>;
