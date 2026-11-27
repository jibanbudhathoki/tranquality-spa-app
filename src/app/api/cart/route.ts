import { clearCart, getCart } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// The logged-in customer's open cart ({ cart: null } when there is none)
export async function GET() {
  try {
    return Response.json({ cart: await getCart() });
  } catch (err) {
    return errorResponse(err, 'Could not load your cart. Please try again.');
  }
}

// Deletes the customer's whole cart, which also unlocks the branch
export async function DELETE() {
  try {
    await clearCart();
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not clear your cart. Please try again.');
  }
}
