import { z } from 'zod';
import { createMembershipPayment } from '@/server/memberships';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { requireSessionToken } from '@/server/session';

const LOGIN_MESSAGE = 'Please log in to buy a membership.';

const createPaymentSchema = z.object({ tierId: z.string().trim().min(1, 'Please choose a membership.') });

// Start a membership purchase: a Fonepay QR for the tier's price
export async function POST(request: Request) {
  const { data, error } = await parseBody(request, createPaymentSchema);
  if (error) return error;

  try {
    const token = await requireSessionToken(LOGIN_MESSAGE);
    return Response.json(await createMembershipPayment(token, data.tierId));
  } catch (err) {
    return errorResponse(err, 'Could not start the payment. Please try again.');
  }
}
