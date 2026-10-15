import { useQuery } from '@tanstack/react-query';
import { getPendingCarts } from '@/api/cart.api';
import { getUpcomingAppointments } from '@/api/appointment.api';
import { queryKeys } from '@/constants/query-keys';

// Confirmed carts waiting for staff approval
export function usePendingCarts(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.pendingCarts,
    queryFn: getPendingCarts,
    enabled,
    staleTime: 1000 * 30,
    retry: false,
  });
}

// Approved appointments that haven't happened yet
export function useUpcomingAppointments(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.upcomingAppointments,
    queryFn: getUpcomingAppointments,
    enabled,
    staleTime: 1000 * 30,
    retry: false,
  });
}
