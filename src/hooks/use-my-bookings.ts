import { useQuery } from '@tanstack/react-query';
import { getPendingCarts } from '@/api/cart.api';
import { getAppointmentHistory, getUpcomingAppointments } from '@/api/appointment.api';
import { getPoints } from '@/api/points.api';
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

// Past appointments, most recent first
export function useAppointmentHistory(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.appointmentHistory,
    queryFn: getAppointmentHistory,
    enabled,
    staleTime: 1000 * 60,
    retry: false,
  });
}

// Loyalty points total and ledger
export function usePoints(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.points,
    queryFn: getPoints,
    enabled,
    staleTime: 1000 * 60,
    retry: false,
  });
}
