import { requireBookingCustomerId } from '@/server/booking-customer';
import { removeCartItemAndClearIfEmpty } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// Removes one line from the customer's cart, and deletes the cart when it's left empty
export async function DELETE(_request: Request, ctx: { params: Promise<{ itemId: string }> }) {
  const { itemId } = await ctx.params;
  try {
    const customerId = await requireBookingCustomerId();
    const cleared = await removeCartItemAndClearIfEmpty(customerId, itemId);
    return Response.json({ ok: true, cleared });
  } catch (err) {
    return errorResponse(err, 'Could not remove this item. Please try again.');
  }
}
