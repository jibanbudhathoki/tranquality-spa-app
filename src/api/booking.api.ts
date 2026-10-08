import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { Booking, CreateBookingPayload } from '@/types/booking.types';

export const getBookings = async (): Promise<Booking[]> => {
  const response = await api.get<Booking[]>(ENDPOINTS.bookings.list);
  return response.data;
};

export const getBookingById = async (id: string): Promise<Booking> => {
  const response = await api.get<Booking>(ENDPOINTS.bookings.detail(id));
  return response.data;
};

export const createBooking = async (payload: CreateBookingPayload): Promise<Booking> => {
  const response = await api.post<Booking>(ENDPOINTS.bookings.create, payload);
  return response.data;
};

export const cancelBooking = async (id: string): Promise<void> => {
  await api.delete(ENDPOINTS.bookings.cancel(id));
};
