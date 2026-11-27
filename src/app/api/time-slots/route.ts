import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { getSessionMemberId } from '@/server/customer';
import { getSessionToken } from '@/server/session';
import { getTimeSlots } from '@/server/time-slots';

const querySchema = z.object({
  serviceId: z.coerce.number().int().positive(),
  outletId: z.string().min(1),
  date: z.iso.date(),
});

export async function GET(request: NextRequest) {
  const query = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!query.success) {
    return Response.json({ message: 'serviceId, outletId and date (yyyy-MM-dd) are required' }, { status: 400 });
  }

  try {
    // IMS takes the member id as customerId (as in the Postman collection); logged-out visitors send ''
    const customerId = await getSessionMemberId(await getSessionToken());
    return Response.json(await getTimeSlots({ ...query.data, customerId }));
  } catch (error) {
    console.error('Failed to load time slots', error);
    return Response.json({ message: 'Could not load time slots' }, { status: 502 });
  }
}
