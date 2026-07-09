import api from './axios';
import { ENDPOINTS } from '@/constants/endpoint';
import { UserSession } from '@/lib/spa-context';

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export const login = async (payload: LoginPayload): Promise<{ token: string; user: UserSession }> => {
  const response = await api.post<{ token: string; user: UserSession }>(ENDPOINTS.auth.login, payload);
  return response.data;
};

export const signup = async (payload: SignupPayload): Promise<{ token: string; user: UserSession }> => {
  const response = await api.post<{ token: string; user: UserSession }>(ENDPOINTS.auth.signup, payload);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post(ENDPOINTS.auth.logout);
};
