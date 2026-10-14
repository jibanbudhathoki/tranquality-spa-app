import 'server-only';

import { CmsCustomer, Gender, UserSession } from '@/types/auth.types';
import {
  LoginSchema,
  ProfileUpdateSchema,
  ResetPasswordSchema,
  SignupSchema,
} from '@/schemas/auth.schema';
import { cmsFetch } from './cms-service';

const GENDER_FROM_CMS: Record<string, Gender> = { '1': 'male', '2': 'female', '3': 'other' };
const GENDER_TO_CMS: Record<Gender, string> = { male: '1', female: '2', other: '3' };

interface CmsResponse<T> {
  data: T;
  message?: string;
}

export function mapCustomer(raw: CmsCustomer): UserSession {
  const firstName = raw.first_name?.trim() ?? '';
  const lastName = raw.last_name?.trim() ?? '';
  return {
    firstName,
    lastName,
    fullName: [firstName, lastName].filter(Boolean).join(' '),
    email: raw.email ?? '',
    phone: raw.phone_number ?? '',
    gender: raw.gender != null ? GENDER_FROM_CMS[String(raw.gender)] : undefined,
    dob: raw.dob ?? undefined,
  };
}

// username = email or phone number. Returns the CMS access token.
export async function loginCustomer({ username, password }: LoginSchema): Promise<string> {
  const response = await cmsFetch<CmsResponse<{ access_token: string }>>('/login', {
    method: 'POST',
    json: { username, password },
  });
  return response.data.access_token;
}

// Returns an access token: from the register response if it includes one, otherwise by logging in.
export async function registerCustomer(input: SignupSchema): Promise<string> {
  const response = await cmsFetch<CmsResponse<{ access_token?: string } | null>>('/register', {
    method: 'POST',
    json: {
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone_number: input.phone,
      password: input.password,
      password_confirmation: input.passwordConfirmation,
    },
  });
  return response.data?.access_token ?? loginCustomer({ username: input.email, password: input.password });
}

export async function logoutCustomer(token: string): Promise<void> {
  await cmsFetch('/logout', { method: 'POST', token });
}

export async function getCustomerProfile(token: string): Promise<UserSession> {
  const response = await cmsFetch<CmsResponse<CmsCustomer>>('/profile', { token, cache: 'no-store' });
  return mapCustomer(response.data);
}

export async function updateCustomerProfile(token: string, input: ProfileUpdateSchema): Promise<UserSession> {
  await cmsFetch('/profile', {
    method: 'POST',
    token,
    form: {
      _method: 'PUT', // Laravel method spoofing, as in the Postman collection
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone_number: input.phone,
      ...(input.gender && { gender: GENDER_TO_CMS[input.gender] }),
      ...(input.dob && { dob: input.dob }),
    },
  });
  return getCustomerProfile(token);
}

// The CMS calls the email-or-phone field "email" on these two endpoints
export async function requestPasswordReset(username: string): Promise<void> {
  await cmsFetch('/forgot-password', { method: 'POST', form: { email: username } });
}

export async function resetCustomerPassword(input: ResetPasswordSchema): Promise<void> {
  await cmsFetch('/reset-password', {
    method: 'POST',
    form: {
      email: input.username,
      token: input.code,
      password: input.password,
      password_confirmation: input.passwordConfirmation,
    },
  });
}
