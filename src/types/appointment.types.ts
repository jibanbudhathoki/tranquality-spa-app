import { OutletResponse, Outlet } from './outlet.types';

// One entry of GET {APPOINTMENT_API_URL}/GetUpcomingAppointments or /GetAppointmentHistory (Bearer member token).
// Note the API's "appoinment" spelling.
export interface RawAppointment {
  scheduleId: number;
  customer?: { id: string; name: string }; // dropped server-side
  service: { id: number; name: string; imagePath?: string; serviceDuration?: number; mrp?: number };
  outlet: OutletResponse; // history sends only branchId, branchName and dbId
  appoinmentTime: string; // upcoming "06:00", history "06:00 AM"
  appoinmentDate: string; // "2026-10-15T00:00:00Z"
}

// "None" comes back as 404 { isSuccess: false, status: "info", result: "No ... found", total: 0 }
export interface AppointmentsResponse {
  isSuccess: boolean;
  status: string;
  result: RawAppointment[];
  total?: number;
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
