import 'server-only';

import { format, parseISO } from 'date-fns';
import { TimeSlot, TimeSlotResponse } from '@/types/time-slot.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';

interface TimeSlotQuery {
  serviceId: number;
  outletId: string;
  date: string; // yyyy-MM-dd
}

export async function getTimeSlots({ serviceId, outletId, date }: TimeSlotQuery): Promise<TimeSlot[]> {
  const response = await appointmentServiceFetch<TimeSlotResponse>('/getTimeSlotForService', {
    method: 'POST',
    cache: 'no-store',
    json: {
      // TODO: send the logged-in customer's code once customer login exists
      customerId: '',
      outletId,
      serviceId,
      // This endpoint expects "13 AUG 2026", unlike the others
      appointmentDate: format(parseISO(date), 'dd MMM yyyy').toUpperCase(),
    },
  });

  if (!response.isSuccess) {
    throw new ApiError(`getTimeSlotForService returned status "${response.status}"`);
  }

  return response.result.map((slot) => ({ start: slot.Start, end: slot.End }));
}
