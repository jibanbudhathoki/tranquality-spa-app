import { requireBookingCustomerId } from '@/server/booking-customer';
import { removeCartItem } from '@/server/cart';
import { errorResponse } from '@/server/route-helpers';

// Removes one line from the customer's cart
export async function DELETE(_request: Request, ctx: { params: Promise<{ itemId: string }> }) {
  const { itemId } = await ctx.params;
  try {
    const customerId = await requireBookingCustomerId();
    await removeCartItem(customerId, itemId);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not remove this item. Please try again.');
  }
}
