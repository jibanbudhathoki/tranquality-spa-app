import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getBookings, getBookingById, createBooking, cancelBooking } from '@/api/booking.api';
import { CreateBookingPayload } from '@/types/booking.types';
import { queryKeys } from '@/constants/query-keys';

export function useBookings() {
  return useQuery({
    queryKey: queryKeys.bookings.all,
    queryFn: getBookings,
    staleTime: 1000 * 60 * 5,
  });
}

export function useBookingDetail(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.bookings.detail(id),
    queryFn: () => (id ? getBookingById(id) : Promise.reject(new Error('Booking id is required'))),
    enabled: Boolean(id),
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => cancelBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}
