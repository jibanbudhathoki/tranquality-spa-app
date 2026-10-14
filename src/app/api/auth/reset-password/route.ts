import { resetPasswordSchema } from '@/schemas/auth.schema';
import { resetCustomerPassword } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, resetPasswordSchema);
  if (error) return error;

  try {
    await resetCustomerPassword(data);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not reset your password. Please try again.');
  }
}
