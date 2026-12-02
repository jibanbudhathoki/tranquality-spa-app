import { confirmMembershipPayment } from '@/server/memberships';
import { errorResponse } from '@/server/route-helpers';
import { requireSessionToken } from '@/server/session';

const LOGIN_MESSAGE = 'Please log in to buy a membership.';

// "Confirm payment" button: check the QR payment and, if paid, activate the membership tier in IMS
export async function POST() {
  try {
    return Response.json(await confirmMembershipPayment(await requireSessionToken(LOGIN_MESSAGE)));
  } catch (err) {
    return errorResponse(err, 'Could not activate your membership. Please contact us.');
  }
}
