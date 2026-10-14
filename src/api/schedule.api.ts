import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { Outlet } from '@/types/outlet.types';
import { TimeSlot } from '@/types/time-slot.types';

export const getServiceOutlets = async (serviceId: number): Promise<Outlet[]> => {
  const response = await api.get<Outlet[]>(ENDPOINTS.serviceOutlets, { params: { serviceId } });
  return response.data;
};

export const getTimeSlots = async (serviceId: number, outletId: string, date: string): Promise<TimeSlot[]> => {
  const response = await api.get<TimeSlot[]>(ENDPOINTS.timeSlots, { params: { serviceId, outletId, date } });
  return response.data;
};
