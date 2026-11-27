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

// For outlets without coordinates: the area named in the address
const REGION_KEYWORDS: [RegExp, string][] = [
  [/kathmandu|lalitpur|bhaktapur|patan/i, 'Kathmandu Valley'],
  [/pokhara|kaski/i, 'Pokhara'],
  [/chitwan|sauraha/i, 'Chitwan'],
  [/bhairahawa|rupandehi/i, 'Bhairahawa'],
];

export function regionOf(outlet: Outlet): string | undefined {
  if (outlet.lat === undefined || outlet.lng === undefined) {
    return REGION_KEYWORDS.find(([pattern]) => pattern.test(outlet.address ?? ''))?.[1];
  }
  const point = { lat: outlet.lat, lng: outlet.lng };
  return REGIONS.reduce((nearest, region) => (distanceKm(point, region) < distanceKm(point, nearest) ? region : nearest)).name;
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

export function coordinatesOf(outlet: Outlet): Coordinates | undefined {
  return outlet.lat !== undefined && outlet.lng !== undefined ? { lat: outlet.lat, lng: outlet.lng } : undefined;
}

// What Google Maps should search for when an outlet has no coordinates
function searchQuery(outlet: Outlet): string {
  return ['Tranquility Spa', outlet.name, outlet.address].filter(Boolean).join(', ');
}

// Keyless Google Maps embed centred on the outlet. Without coordinates it shows the address's area:
// searching by spa name makes Google pin a different Tranquility branch.
export function mapEmbedUrl(outlet: Outlet, zoom = 16): string {
  const coordinates = coordinatesOf(outlet);
  if (coordinates) return `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=${zoom}&output=embed`;
  const area = outlet.address ?? `${outlet.name}, Nepal`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(area)}&z=15&output=embed`;
}

// Google Maps directions to the outlet (the place link when there is one, else coordinates, else a search)
export function directionsUrl(outlet: Outlet): string {
  if (outlet.mapsUrl) return outlet.mapsUrl;
  const coordinates = coordinatesOf(outlet);
  if (!coordinates) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery(outlet))}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
}
