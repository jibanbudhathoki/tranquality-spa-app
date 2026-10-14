import axios, { isAxiosError } from 'axios';
import { env } from '@/constants/env';

// Calls our own Next.js route handlers (src/app/api). Auth is an httpOnly cookie, sent automatically.
const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// The message our routes return in { message }, or a fallback
export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return error instanceof Error ? error.message : fallback;
}

export default api;
