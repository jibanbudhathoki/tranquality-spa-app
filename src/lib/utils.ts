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

// "2026-10-15" -> "October 15, 2026" (CMS published dates)
export function formatPublishedDate(isoDate?: string): string | undefined {
  if (!isoDate) return undefined;
  const date = new Date(`${isoDate.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
