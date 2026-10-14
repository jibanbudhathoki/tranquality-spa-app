import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { UserSession } from '@/types/auth.types';
import {
  ForgotPasswordSchema,
  LoginSchema,
  ProfileUpdateSchema,
  ResetPasswordSchema,
  SignupSchema,
} from '@/schemas/auth.schema';

export const getSession = async (): Promise<UserSession | null> => {
  const response = await api.get<{ user: UserSession | null }>(ENDPOINTS.auth.session);
  return response.data.user;
};

export const login = async (payload: LoginSchema): Promise<UserSession> => {
  const response = await api.post<{ user: UserSession }>(ENDPOINTS.auth.login, payload);
  return response.data.user;
};

export const register = async (payload: SignupSchema): Promise<UserSession> => {
  const response = await api.post<{ user: UserSession }>(ENDPOINTS.auth.register, payload);
  return response.data.user;
};

export const logout = async (): Promise<void> => {
  await api.post(ENDPOINTS.auth.logout);
};

export const forgotPassword = async (payload: ForgotPasswordSchema): Promise<void> => {
  await api.post(ENDPOINTS.auth.forgotPassword, payload);
};

export const resetPassword = async (payload: ResetPasswordSchema): Promise<void> => {
  await api.post(ENDPOINTS.auth.resetPassword, payload);
};

export const updateProfile = async (payload: ProfileUpdateSchema): Promise<UserSession> => {
  const response = await api.put<{ user: UserSession }>(ENDPOINTS.auth.profile, payload);
  return response.data.user;
};
