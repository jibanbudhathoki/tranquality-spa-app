import api from './axios';
import { ENDPOINTS } from '@/constants/endpoint';
import { Booking } from '@/lib/spa-context';

export interface CreateBookingPayload {
  fullName: string;
  email: string;
  phone: string;
  locationId: string;
  locationName: string;
  serviceId: string;
  serviceTitle: string;
  servicePrice: number;
  date: string;
  timeSlot: string;
  notes?: string;
}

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
