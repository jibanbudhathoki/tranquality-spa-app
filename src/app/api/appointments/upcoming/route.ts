import { requireBookingCustomerId } from '@/server/booking-customer';
import { getUpcomingAppointments } from '@/server/appointments';
import { errorResponse } from '@/server/route-helpers';

// The logged-in customer's approved upcoming appointments
export async function GET() {
  try {
    const customerId = await requireBookingCustomerId();
    return Response.json({ appointments: await getUpcomingAppointments(customerId) });
  } catch (err) {
    return errorResponse(err, 'Could not load your appointments. Please try again.');
  }
}
