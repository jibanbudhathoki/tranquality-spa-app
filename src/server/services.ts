import 'server-only';

import { Service, ServiceResponse } from '@/types/service.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';

const SERVICES_REVALIDATE_SECONDS = 60 * 60;

// Trailing duration marker: "BALINESE 90'" or "CHARAN ABHYANGA 30\""
const DURATION_SUFFIX = /\s*\d+\s*['"]\s*$/;

// Capitalise after start, space, "(", "-" or "/" so "DAD'S" stays "Dad's"
function toTitleCase(value: string): string {
  return value.toLowerCase().replace(/(^|[\s(\-/])(\w)/g, (_, sep: string, char: string) => sep + char.toUpperCase());
}

function cleanName(value: string): string {
  return value.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
}

export function groupServices(raw: ServiceResponse[]): Service[] {
  const groups = new Map<string, Service>();

  for (const item of raw) {
    const baseName = cleanName(item.serviceName.replace(DURATION_SUFFIX, ''));
    const key = baseName.toLowerCase();

    let group = groups.get(key);
    if (!group) {
      group = {
        id: key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        title: toTitleCase(baseName),
        options: [],
      };
      groups.set(key, group);
    }

    // Image paths contain spaces, so encode them for next/image
    if (!group.image && item.imagePath) group.image = encodeURI(item.imagePath);
    group.options.push({ id: item.id, duration: item.serviceDuration, price: item.mrp });
  }

  return [...groups.values()].map((group) => ({
    ...group,
    options: group.options.sort((a, b) => a.duration - b.duration),
  }));
}

// All services, or only those a branch offers (GET /GetServiceListForApp?branchId=TSN).
// Returns [] when the API is unreachable so the page still renders.
export async function getServices(branchId?: string): Promise<Service[]> {
  const path = branchId
    ? `/GetServiceListForApp?branchId=${encodeURIComponent(branchId)}`
    : '/GetServiceListForApp';
  try {
    const services = await appointmentServiceFetch<ServiceResponse[]>(path, {
      next: { revalidate: SERVICES_REVALIDATE_SECONDS, tags: ['services'] },
    });
    return groupServices(services);
  } catch (error) {
    // A branch with no services answers 400 "No Services found."
    if (branchId && error instanceof ApiError && error.status === 400) return [];
    console.error('Failed to load services', error);
    return [];
  }
}
