import { changePasswordSchema } from '@/schemas/auth.schema';
import { changeCustomerPassword } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { getSessionToken } from '@/server/session';

// Change the logged-in member's password (IMS checks the current one)
export async function POST(request: Request) {
  const token = await getSessionToken();
  if (!token) return Response.json({ message: 'Please log in.' }, { status: 401 });

  const { data, error } = await parseBody(request, changePasswordSchema);
  if (error) return error;

  try {
    await changeCustomerPassword(token, data);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not change your password. Please try again.');
  }
}
