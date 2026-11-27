import { getMemberPoints } from '@/server/points';
import { errorResponse } from '@/server/route-helpers';
import { requireSessionToken } from '@/server/session';

// The logged-in member's loyalty points: total, per-division balances and ledger
export async function GET() {
  try {
    return Response.json(await getMemberPoints(await requireSessionToken()));
  } catch (err) {
    return errorResponse(err, 'Could not load your points. Please try again.');
  }
}
