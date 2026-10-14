import 'server-only';

import { Outlet, OutletResponse } from '@/types/outlet.types';
import { appointmentServiceFetch } from './appointment-service';

const OUTLETS_REVALIDATE_SECONDS = 60 * 60;

function toTitleCase(value: string): string {
  return value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

// "TRANQUILITY SPA PVT. LTD.(NAXAL)" -> "Naxal", "TRANQUILITY SPA RAMADA BY WYNDHAM" -> "Ramada By Wyndham"
function toShortName(branchName: string): string {
  const inParentheses = branchName.match(/\(([^)]+)\)/)?.[1];
  const short = inParentheses ?? branchName.replace(/^\s*tranquility\s+spa\s*/i, '');
  return toTitleCase(short.trim() || branchName.trim());
}

// "HATTIGAUDA-6,KATHMANDU" -> "Hattigauda-6, Kathmandu"
function formatAddress(address?: string): string | undefined {
  const cleaned = address?.replace(/\s*,\s*/g, ', ').trim();
  return cleaned ? toTitleCase(cleaned) : undefined;
}

export function mapOutlet(raw: OutletResponse): Outlet {
  return {
    id: raw.branchId,
    name: toShortName(raw.branchName),
    fullName: raw.branchName.trim(),
    address: formatAddress(raw.address),
    phone: raw.phone,
    email: raw.email,
    imageUrl: raw.imageUrl,
  };
}

// Returns [] when the API is unreachable so the site still renders.
export async function getOutlets(): Promise<Outlet[]> {
  try {
    const outlets = await appointmentServiceFetch<OutletResponse[]>('/getOutlet', {
      next: { revalidate: OUTLETS_REVALIDATE_SECONDS, tags: ['outlets'] },
    });
    return outlets.map(mapOutlet);
  } catch (error) {
    console.error('Failed to load outlets', error);
    return [];
  }
}

// Outlets that offer a given API service (GET /GetServiceOutlets?serviceId=)
export async function getServiceOutlets(serviceId: number): Promise<Outlet[]> {
  const outlets = await appointmentServiceFetch<OutletResponse[]>(`/GetServiceOutlets?serviceId=${serviceId}`, {
    next: { revalidate: OUTLETS_REVALIDATE_SECONDS, tags: ['outlets'] },
  });
  return outlets.map(mapOutlet);
}
