import { verifySignupSchema } from '@/schemas/auth.schema';
import { completeRegistration, getCustomerProfile } from '@/server/customer';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { setSessionToken } from '@/server/session';

// Step 2 of signup: validate the OTP (creates the member), then log the new member in.
export async function POST(request: Request) {
  const { data, error } = await parseBody(request, verifySignupSchema);
  if (error) return error;

  try {
    const token = await completeRegistration(data);
    await setSessionToken(token);
    const user = await getCustomerProfile(token);
    return Response.json({ user });
  } catch (err) {
    return errorResponse(err, 'Could not verify the code. Please try again.');
  }
}
