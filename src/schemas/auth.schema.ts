import { z } from 'zod';

// New-account password rules (originally the CMS rules; IMS itself accepts weaker passwords,
// so login only checks that a password was entered)
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters.')
  .regex(/[a-z]/, 'Password must contain a lowercase letter.')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter.')
  .regex(/[0-9]/, 'Password must contain a number.')
  .regex(/[^A-Za-z0-9]/, 'Password must contain a symbol.');

const phoneSchema = z.string().trim().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number.');

// IMS logs members in by mobile number only
export const loginSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(1, 'Please enter your password.'),
});

export const signupSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Please enter your first name.'),
    lastName: z.string().trim().min(1, 'Please enter your last name.'),
    email: z.email('Please enter a valid email address.').trim(),
    phone: phoneSchema,
    // Optional; IMS registerMember takes them as "sex" and "dob"
    gender: z.enum(['male', 'female', 'other']).optional(),
    dob: z.iso.date('Please enter a valid date of birth.').optional(),
    password: passwordSchema,
    passwordConfirmation: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Passwords do not match.',
    path: ['passwordConfirmation'],
  });

// Second signup step: the OTP sent to the phone, plus what's needed to validate it and log in
export const verifySignupSchema = z.object({
  phone: phoneSchema,
  email: z.email('Please enter a valid email address.').trim(),
  password: z.string().min(1),
  otp: z.string().trim().regex(/^[A-Za-z0-9]{4,8}$/, 'Please enter the code we sent to your phone or email.'),
});

// New password uses the signup rules; the current one is whatever IMS has
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Please enter your current password.'),
    newPassword: passwordSchema,
    newPasswordConfirmation: z.string(),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirmation, {
    message: 'New passwords do not match.',
    path: ['newPasswordConfirmation'],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: 'Choose a new password that is different from your current one.',
    path: ['newPassword'],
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
export type VerifySignupSchema = z.infer<typeof verifySignupSchema>;
export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;
export type ProfileUpdateSchema = z.infer<typeof profileUpdateSchema>;
