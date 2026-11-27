import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { Appointment } from '@/types/appointment.types';

export const getUpcomingAppointments = async (): Promise<Appointment[]> => {
  const response = await api.get<{ appointments: Appointment[] }>(ENDPOINTS.appointments.upcoming);
  return response.data.appointments;
};

export const getAppointmentHistory = async (): Promise<Appointment[]> => {
  const response = await api.get<{ appointments: Appointment[] }>(ENDPOINTS.appointments.history);
  return response.data.appointments;
};
