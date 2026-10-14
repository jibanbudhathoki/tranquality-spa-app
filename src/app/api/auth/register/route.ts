import { signupSchema } from '@/schemas/auth.schema';
import { getCustomerProfile, registerCustomer } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { setSessionToken } from '@/server/session';
import { tryLinkBookingCustomer } from '@/server/booking-customer';

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, signupSchema);
  if (error) return error;

  try {
    const token = await registerCustomer(data);
    await setSessionToken(token);
    const user = await getCustomerProfile(token);
    await tryLinkBookingCustomer(token, user.phone);
    return Response.json({ user });
  } catch (err) {
    return errorResponse(err, 'Could not create your account. Please try again.');
  }
}
