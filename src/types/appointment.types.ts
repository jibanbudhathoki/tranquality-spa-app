import { OutletResponse, Outlet } from './outlet.types';

// GET {APPOINTMENT_API_URL}/GetUpcomingAppointments (x-customer-id). Note the API's "appoinment" spelling.
export interface UpcomingAppointmentsResponse {
  isSuccess: boolean;
  status: string;
  result: {
    scheduleId: number;
    customer?: { id: string; name: string }; // dropped server-side
    service: { id: number; name: string };
    outlet: OutletResponse;
    appoinmentTime: string; // "06:00"
    appoinmentDate: string; // "2026-10-15T00:00:00Z"
  }[];
}

export interface Appointment {
  id: number; // scheduleId
  serviceId: number;
  title: string;
  image?: string;
  duration: number; // minutes, 0 when unknown
  outlet: Outlet;
  date: string; // yyyy-MM-dd
  time: string; // "06:00 AM"
}
