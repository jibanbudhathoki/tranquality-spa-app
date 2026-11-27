import { signupSchema } from '@/schemas/auth.schema';
import { startRegistration } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';

// Step 1 of signup: IMS checks the details and texts an OTP. Call again to resend the code.
// Step 2 is /api/auth/register/verify.
export async function POST(request: Request) {
  const { data, error } = await parseBody(request, signupSchema);
  if (error) return error;

  try {
    await startRegistration(data);
    return Response.json({ otpSent: true });
  } catch (err) {
    return errorResponse(err, 'Could not create your account. Please try again.');
  }
}
