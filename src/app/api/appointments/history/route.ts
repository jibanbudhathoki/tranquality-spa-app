import { getAppointmentHistory } from '@/server/appointments';
import { errorResponse } from '@/server/route-helpers';

// The logged-in customer's past appointments
export async function GET() {
  try {
    return Response.json({ appointments: await getAppointmentHistory() });
  } catch (err) {
    return errorResponse(err, 'Could not load your past appointments. Please try again.');
  }
}
