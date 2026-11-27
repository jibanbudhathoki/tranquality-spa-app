import { loginSchema } from '@/schemas/auth.schema';
import { getCustomerProfile, loginCustomer } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { setSessionToken } from '@/server/session';

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, loginSchema);
  if (error) return error;

  try {
    const token = await loginCustomer(data);
    await setSessionToken(token);
    const user = await getCustomerProfile(token);
    return Response.json({ user });
  } catch (err) {
    return errorResponse(err, 'Could not log in. Please try again.');
  }
}
