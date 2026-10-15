import 'server-only';

import { format, parse } from 'date-fns';
import { Appointment, UpcomingAppointmentsResponse } from '@/types/appointment.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';
import { mapOutlet } from './outlets';
import { getServices } from './services';

// "06:00" -> "06:00 AM"
function toDisplayTime(value: string): string {
  const parsed = parse(value, 'HH:mm', new Date());
  return Number.isNaN(parsed.getTime()) ? value : format(parsed, 'hh:mm a');
}

// Approved appointments that haven't happened yet, soonest first
export async function getUpcomingAppointments(customerId: string): Promise<Appointment[]> {
  const response = await appointmentServiceFetch<UpcomingAppointmentsResponse>('/GetUpcomingAppointments', {
    cache: 'no-store',
    headers: { 'x-customer-id': customerId },
  });
  if (!response.isSuccess) {
    throw new ApiError(`GetUpcomingAppointments returned status "${response.status}"`, 502);
  }

  const services = await getServices();
  return (response.result ?? [])
    .map((raw): Appointment => {
      // The grouped service gives the friendly title, image and duration
      const service = services.find((s) => s.options.some((o) => o.id === raw.service.id));
      const option = service?.options.find((o) => o.id === raw.service.id);
      return {
        id: raw.scheduleId,
        serviceId: raw.service.id,
        title: service?.title ?? raw.service.name.trim(),
        image: service?.image,
        duration: option?.duration ?? 0,
        outlet: mapOutlet(raw.outlet),
        date: raw.appoinmentDate.slice(0, 10),
        time: toDisplayTime(raw.appoinmentTime),
      };
    })
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
}
