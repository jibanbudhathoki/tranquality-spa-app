import { format, parse } from 'date-fns';
import { z } from 'zod';
import { requireBookingCustomerId } from '@/server/booking-customer';
import { addItemToCart, createCart, updateCartItem } from '@/server/cart';
import { MAX_GUESTS } from '@/constants/booking';
import { errorResponse, parseBody } from '@/server/route-helpers';

const addItemSchema = z.object({
  serviceId: z.number().int().positive(),
  outletId: z.string().min(1),
  date: z.iso.date(),
  time: z.string().regex(/^\d{1,2}:\d{2} (AM|PM)$/i, 'Please choose a time slot.'), // slot start, e.g. "01:00 PM"
  quantity: z.number().int().min(1).max(MAX_GUESTS),
  newCart: z.boolean(), // true when the customer has no open cart yet
});

// Adds a service to the customer's cart, creating the cart first if needed
export async function POST(request: Request) {
  const { data, error } = await parseBody(request, addItemSchema);
  if (error) return error;

  try {
    const customerId = await requireBookingCustomerId();
    if (data.newCart) await createCart(customerId, data.outletId, data.date);
    await addItemToCart(customerId, {
      serviceId: data.serviceId,
      quantity: data.quantity,
      time: format(parse(data.time, 'hh:mm a', new Date()), 'HH:mm'),
      outletId: data.outletId,
      date: data.date,
    });
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not add this service to your cart. Please try again.');
  }
}

const updateItemSchema = z.object({
  serviceId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(MAX_GUESTS),
});

// Changes the number of guests for a cart item (the API matches it by serviceId)
export async function PATCH(request: Request) {
  const { data, error } = await parseBody(request, updateItemSchema);
  if (error) return error;

  try {
    const customerId = await requireBookingCustomerId();
    await updateCartItem(customerId, data.serviceId, data.quantity);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not update this item. Please try again.');
  }
}
