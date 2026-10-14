import { useQuery } from '@tanstack/react-query';
import { getServiceOutlets, getTimeSlots } from '@/api/schedule.api';
import { queryKeys } from '@/constants/query-keys';

export function useServiceOutlets(serviceId: number | undefined) {
  return useQuery({
    queryKey: queryKeys.serviceOutlets(serviceId),
    queryFn: () => getServiceOutlets(serviceId!),
    enabled: Boolean(serviceId),
    staleTime: 1000 * 60 * 30,
  });
}

// Slots change as people book, so keep them fresh
export function useTimeSlots(serviceId: number | undefined, outletId: string | undefined, date: string | undefined) {
  return useQuery({
    queryKey: queryKeys.timeSlots(serviceId, outletId, date),
    queryFn: () => getTimeSlots(serviceId!, outletId!, date!),
    enabled: Boolean(serviceId && outletId && date),
    staleTime: 1000 * 30,
  });
}
