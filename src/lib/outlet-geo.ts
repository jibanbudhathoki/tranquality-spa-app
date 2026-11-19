import { Outlet } from '@/types/outlet.types';

export interface Coordinates {
  lat: number;
  lng: number;
}

// Areas the spa finder groups outlets into; an outlet belongs to the nearest one
const REGIONS: (Coordinates & { name: string })[] = [
  { name: 'Kathmandu Valley', lat: 27.7, lng: 85.32 },
  { name: 'Pokhara', lat: 28.21, lng: 83.96 },
  { name: 'Chitwan', lat: 27.58, lng: 84.5 },
  { name: 'Bhairahawa', lat: 27.51, lng: 83.45 },
];

export const REGION_NAMES = REGIONS.map((region) => region.name);

// Great-circle distance in kilometres
export function distanceKm(a: Coordinates, b: Coordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export function regionOf(outlet: Outlet): string | undefined {
  if (outlet.lat === undefined || outlet.lng === undefined) return undefined;
  const point = { lat: outlet.lat, lng: outlet.lng };
  return REGIONS.reduce((nearest, region) => (distanceKm(point, region) < distanceKm(point, nearest) ? region : nearest)).name;
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

// Keyless Google Maps embed centred on the outlet
export function mapEmbedUrl({ lat, lng }: Coordinates, zoom = 16): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}

// Google Maps directions to the outlet (the place link when there is one)
export function directionsUrl(outlet: Outlet): string | undefined {
  if (outlet.mapsUrl) return outlet.mapsUrl;
  if (outlet.lat === undefined || outlet.lng === undefined) return undefined;
  return `https://www.google.com/maps/dir/?api=1&destination=${outlet.lat},${outlet.lng}`;
}
