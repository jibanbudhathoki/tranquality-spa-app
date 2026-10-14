import { forgotPasswordSchema } from '@/schemas/auth.schema';
import { requestPasswordReset } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, forgotPasswordSchema);
  if (error) return error;

  try {
    await requestPasswordReset(data.username);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not send the reset code. Please try again.');
  }
}
