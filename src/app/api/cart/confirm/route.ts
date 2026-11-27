import { confirmCart } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// Submits the open cart for staff approval
export async function POST() {
  try {
    await confirmCart();
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not confirm your booking. Please try again.');
  }
}
