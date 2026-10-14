import 'server-only';

import { format, parse } from 'date-fns';
import { Cart, CartItem, CartResponse } from '@/types/cart.types';
import { Service } from '@/types/service.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';
import { mapOutlet } from './outlets';
import { getServices } from './services';

// Response shapes aren't documented yet; some Appointment Service calls report failure in a 200 body.
interface AppointmentResult {
  isSuccess?: boolean;
  IsSuccess?: boolean;
  result?: unknown;
}

// POST with a JSON body, or GET when there is no body (removeCartItem and clearCart are GETs on the API)
async function cartRequest(path: string, customerId: string, body?: unknown): Promise<unknown> {
  const response = await appointmentServiceFetch<AppointmentResult>(path, {
    method: body === undefined ? 'GET' : 'POST',
    cache: 'no-store',
    headers: { 'x-customer-id': customerId },
    json: body,
  });
  if (response?.isSuccess === false || response?.IsSuccess === false) {
    throw new ApiError(typeof response.result === 'string' ? response.result : `${path} failed`, 400);
  }
  return response;
}

// POST /createCart { outletId, appointmentDate: yyyy-MM-dd }. One open cart per customer.
export function createCart(customerId: string, outletId: string, date: string) {
  return cartRequest('/createCart', customerId, { outletId, appointmentDate: date });
}

// POST /addItemToCart { serviceId, quantity, appointmentTime: "HH:mm", outletId, appointmentDate }
export function addItemToCart(
  customerId: string,
  item: { serviceId: number; quantity: number; time: string; outletId: string; date: string },
) {
  return cartRequest('/addItemToCart', customerId, {
    serviceId: item.serviceId,
    quantity: item.quantity,
    appointmentTime: item.time,
    outletId: item.outletId,
    appointmentDate: item.date,
  });
}

// POST /updateCartItem { serviceId, quantity }. The API matches the cart line by serviceId.
export function updateCartItem(customerId: string, serviceId: number, quantity: number) {
  return cartRequest('/updateCartItem', customerId, { serviceId, quantity });
}

// GET /removeCartItem/{itemId}, where itemId is the cart line id (not the service id)
export function removeCartItem(customerId: string, itemId: string) {
  return cartRequest(`/removeCartItem/${encodeURIComponent(itemId)}`, customerId);
}

// GET /clearCart deletes the customer's whole open cart
export function clearCart(customerId: string) {
  return cartRequest('/clearCart', customerId);
}

// First present field among candidate names (the item shape isn't documented yet)
function pick<T>(raw: Record<string, unknown>, keys: string[]): T | undefined {
  for (const key of keys) {
    if (raw[key] !== undefined && raw[key] !== null) return raw[key] as T;
  }
  return undefined;
}

// "13:00" -> "01:00 PM"; leaves anything else as-is
function toDisplayTime(value: string): string {
  const parsed = parse(value, 'HH:mm', new Date());
  return Number.isNaN(parsed.getTime()) ? value : format(parsed, 'hh:mm a');
}

function mapCartItem(raw: Record<string, unknown>, services: Service[], cartDate: string): CartItem {
  const serviceId = Number(pick(raw, ['serviceId', 'ServiceId', 'SERVICEID']));
  // Title, image, duration and price come from the service list
  const service = services.find((s) => s.options.some((o) => o.id === serviceId));
  const option = service?.options.find((o) => o.id === serviceId);
  const date = String(pick(raw, ['appointmentDate', 'AppointmentDate']) ?? cartDate).slice(0, 10);

  return {
    id: String(pick(raw, ['itemId', 'cartItemId', 'id', 'Id', 'ID']) ?? serviceId),
    serviceOptionId: serviceId,
    title: service?.title ?? String(pick(raw, ['serviceName', 'ServiceName', 'name']) ?? `Service #${serviceId}`),
    image: service?.image,
    duration: option?.duration ?? Number(pick(raw, ['serviceDuration', 'duration']) ?? 0),
    price: option?.price ?? Number(pick(raw, ['rate', 'price', 'mrp', 'amount']) ?? 0),
    quantity: Number(pick(raw, ['quantity', 'Quantity', 'qty']) ?? 1),
    date,
    time: toDisplayTime(String(pick(raw, ['appointmentTime', 'AppointmentTime', 'time']) ?? '')),
  };
}

// The customer's open cart, or null if they have none
export async function getCart(customerId: string): Promise<Cart | null> {
  let response: CartResponse;
  try {
    response = await appointmentServiceFetch<CartResponse>('/GetCart', {
      cache: 'no-store',
      headers: { 'x-customer-id': customerId },
    });
  } catch (error) {
    // TODO: confirm what GetCart returns when there is no cart; treat 400/404 as "no cart"
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) return null;
    throw error;
  }

  if (!response?.cartId || !response.outlet) return null;

  const date = (response.appointmentDate ?? '').slice(0, 10);
  const services = await getServices();
  return {
    id: response.cartId,
    outlet: mapOutlet(response.outlet),
    date,
    items: (response.items ?? []).map((item) => mapCartItem(item, services, date)),
  };
}
