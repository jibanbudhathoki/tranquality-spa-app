import { profileUpdateSchema } from '@/schemas/auth.schema';
import { updateCustomerProfile } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { getSessionToken } from '@/server/session';
import { tryLinkBookingCustomer } from '@/server/booking-customer';

export async function PUT(request: Request) {
  const token = await getSessionToken();
  if (!token) return Response.json({ message: 'Please log in.' }, { status: 401 });

  const { data, error } = await parseBody(request, profileUpdateSchema);
  if (error) return error;

  try {
    const user = await updateCustomerProfile(token, data);
    // The phone number may have changed, so look up the booking customer id again
    await tryLinkBookingCustomer(token, user.phone);
    return Response.json({ user });
  } catch (err) {
    return errorResponse(err, 'Could not update your profile. Please try again.');
  }
}
