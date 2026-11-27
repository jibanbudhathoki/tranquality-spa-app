import { getUpcomingAppointments } from '@/server/appointments';
import { errorResponse } from '@/server/route-helpers';

// The logged-in customer's approved upcoming appointments
export async function GET() {
  try {
    return Response.json({ appointments: await getUpcomingAppointments() });
  } catch (err) {
    return errorResponse(err, 'Could not load your appointments. Please try again.');
  }
}
