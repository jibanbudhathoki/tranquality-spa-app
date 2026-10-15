import { requireBookingCustomerId } from '@/server/booking-customer';
import { getPendingCarts } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// Confirmed carts waiting for staff approval
export async function GET() {
  try {
    const customerId = await requireBookingCustomerId();
    return Response.json({ carts: await getPendingCarts(customerId) });
  } catch (err) {
    return errorResponse(err, 'Could not load your bookings. Please try again.');
  }
}
