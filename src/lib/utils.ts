import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// "90 mins", or '' when the API has no duration (0)
export function formatDuration(minutes: number): string {
  return minutes > 0 ? `${minutes} mins` : '';
}

// Only allow same-site paths as post-login redirects (blocks "//evil.com" and absolute URLs)
export function getSafeRedirect(value: string | null | undefined, fallback = '/booking'): string {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : fallback;
}

export function loginUrl(redirectTo: string): string {
  return `/account/login?redirect=${encodeURIComponent(redirectTo)}`;
}
