import { requireBookingCustomerId } from '@/server/booking-customer';
import { clearCart, getCart } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// The logged-in customer's open cart ({ cart: null } when there is none)
export async function GET() {
  try {
    const customerId = await requireBookingCustomerId();
    return Response.json({ cart: await getCart(customerId) });
  } catch (err) {
    return errorResponse(err, 'Could not load your cart. Please try again.');
  }
}

// Deletes the customer's whole cart, which also unlocks the branch
export async function DELETE() {
  try {
    const customerId = await requireBookingCustomerId();
    await clearCart(customerId);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not clear your cart. Please try again.');
  }
}
