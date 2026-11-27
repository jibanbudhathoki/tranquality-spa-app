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

// "Tranquility Spa - The Soaltee Kathmandu" -> "The Soaltee Kathmandu", "Hotel Crowne Imperial | Best Star..." -> "Hotel Crowne Imperial"
function toVenue(searchName?: string | null): string | undefined {
  const venue = searchName
    ?.split('|')[0]
    .replace(/^\s*tranquility\s+spa\s*[-–]?\s*/i, '')
    .trim();
  if (!venue) return undefined;
  return venue === venue.toLowerCase() ? toTitleCase(venue) : venue;
}

// Branches that aren't spas customers can visit (they also have no location or CustomerViewableOutlet flag)
const INTERNAL_BRANCH = /head\s*office|\(\s*central\s*\)/i;

const isCoordinate = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value !== 0;

export function mapOutlet(raw: OutletResponse): Outlet {
  const hasLocation = isCoordinate(raw.Lat) && isCoordinate(raw.Lng);
  return {
    id: raw.branchId,
    name: toShortName(raw.branchName),
    fullName: raw.branchName.trim(),
    address: formatAddress(raw.address),
    phone: raw.phone,
    email: raw.email,
    imageUrl: raw.imageUrl || undefined,
    venue: toVenue(raw.SearchName),
    lat: hasLocation ? raw.Lat! : undefined,
    lng: hasLocation ? raw.Lng! : undefined,
    mapsUrl: raw.GMapsUrl?.trim() || undefined,
    customerViewable: !INTERNAL_BRANCH.test(raw.branchName),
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
