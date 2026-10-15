import { requireBookingCustomerId } from '@/server/booking-customer';
import { confirmCart } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// Submits the open cart for staff approval
export async function POST() {
  try {
    const customerId = await requireBookingCustomerId();
    await confirmCart(customerId);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not confirm your booking. Please try again.');
  }
}
