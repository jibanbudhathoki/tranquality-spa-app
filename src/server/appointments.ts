import 'server-only';

import { format, parse } from 'date-fns';
import { Appointment, AppointmentsResponse, RawAppointment } from '@/types/appointment.types';
import { Service } from '@/types/service.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';
import { mapOutlet } from './outlets';
import { getServices } from './services';
import { requireSessionToken } from './session';

// Upcoming sends "06:00", history sends "06:00 AM"; returns null for anything else
function parseTime(value: string): Date | null {
  for (const pattern of ['HH:mm', 'hh:mm a']) {
    const parsed = parse(value.trim(), pattern, new Date(2000, 0, 1));
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return null;
}

// "yyyy-MM-dd HH:mm", for sorting (the display time's AM/PM doesn't sort as text)
function sortKey(raw: RawAppointment): string {
  const time = parseTime(raw.appoinmentTime);
  return `${raw.appoinmentDate.slice(0, 10)} ${time ? format(time, 'HH:mm') : raw.appoinmentTime}`;
}

function mapAppointment(raw: RawAppointment, services: Service[]): Appointment {
  // The grouped service gives the friendly title, image and duration; the API's own fields are the fallback
  const service = services.find((s) => s.options.some((o) => o.id === raw.service.id));
  const option = service?.options.find((o) => o.id === raw.service.id);
  const time = parseTime(raw.appoinmentTime);
  return {
    id: raw.scheduleId,
    serviceId: raw.service.id,
    title: service?.title ?? raw.service.name.trim(),
    image: service?.image ?? (raw.service.imagePath ? encodeURI(raw.service.imagePath) : undefined),
    duration: option?.duration ?? raw.service.serviceDuration ?? 0,
    outlet: mapOutlet(raw.outlet),
    date: raw.appoinmentDate.slice(0, 10),
    time: time ? format(time, 'hh:mm a') : raw.appoinmentTime,
  };
}

// Both lists identify the customer by the member's IMS login token (Bearer). "None" is a
// 404 { isSuccess: false, status: "info", result: "No ... found" }, which becomes [].
async function fetchAppointments(path: string): Promise<{ raw: RawAppointment[]; services: Service[] }> {
  let response: AppointmentsResponse;
  try {
    response = await appointmentServiceFetch<AppointmentsResponse>(path, {
      cache: 'no-store',
      token: await requireSessionToken(),
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return { raw: [], services: [] };
    throw error;
  }
  if (!response.isSuccess) {
    throw new ApiError(`${path} returned status "${response.status}"`, 502);
  }
  return { raw: response.result ?? [], services: await getServices() };
}

// Approved appointments that haven't happened yet, soonest first
export async function getUpcomingAppointments(): Promise<Appointment[]> {
  const { raw, services } = await fetchAppointments('/GetUpcomingAppointments');
  return [...raw].sort((a, b) => sortKey(a).localeCompare(sortKey(b))).map((item) => mapAppointment(item, services));
}

// Past appointments, most recent first
export async function getAppointmentHistory(): Promise<Appointment[]> {
  const { raw, services } = await fetchAppointments('/GetAppointmentHistory');
  return [...raw].sort((a, b) => sortKey(b).localeCompare(sortKey(a))).map((item) => mapAppointment(item, services));
}
