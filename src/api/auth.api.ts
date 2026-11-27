import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { UserSession } from '@/types/auth.types';
import {
  ChangePasswordSchema,
  LoginSchema,
  ProfileUpdateSchema,
  SignupSchema,
  VerifySignupSchema,
} from '@/schemas/auth.schema';

export const getSession = async (): Promise<UserSession | null> => {
  const response = await api.get<{ user: UserSession | null }>(ENDPOINTS.auth.session);
  return response.data.user;
};

export const login = async (payload: LoginSchema): Promise<UserSession> => {
  const response = await api.post<{ user: UserSession }>(ENDPOINTS.auth.login, payload);
  return response.data.user;
};

// Sends (or resends) the signup OTP to the phone number
export const register = async (payload: SignupSchema): Promise<void> => {
  await api.post(ENDPOINTS.auth.register, payload);
};

// Validates the OTP, creating the account, and logs in
export const verifyRegistration = async (payload: VerifySignupSchema): Promise<UserSession> => {
  const response = await api.post<{ user: UserSession }>(ENDPOINTS.auth.verifyRegistration, payload);
  return response.data.user;
};

export const logout = async (): Promise<void> => {
  await api.post(ENDPOINTS.auth.logout);
};

export const updateProfile = async (payload: ProfileUpdateSchema): Promise<UserSession> => {
  const response = await api.put<{ user: UserSession }>(ENDPOINTS.auth.profile, payload);
  return response.data.user;
};

export const changePassword = async (payload: ChangePasswordSchema): Promise<void> => {
  await api.post(ENDPOINTS.auth.changePassword, payload);
};
