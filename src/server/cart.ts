import 'server-only';

import { format, parse } from 'date-fns';
import { Cart, CartItem, CartItemResponse, CartResponse } from '@/types/cart.types';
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

// Removes a line, then deletes the cart if that was the last one, so an empty cart
// doesn't keep the customer locked to its branch and date. Returns true when the cart was cleared.
export async function removeCartItemAndClearIfEmpty(customerId: string, itemId: string): Promise<boolean> {
  await removeCartItem(customerId, itemId);
  const cart = await getCart(customerId);
  if (!cart || cart.items.length > 0) return false;
  await clearCart(customerId);
  return true;
}

// "13:00" -> "01:00 PM"; leaves anything else as-is
function toDisplayTime(value: string): string {
  const parsed = parse(value, 'HH:mm', new Date());
  return Number.isNaN(parsed.getTime()) ? value : format(parsed, 'hh:mm a');
}

function mapCartItem(raw: CartItemResponse, services: Service[], date: string): CartItem {
  // The grouped service gives the friendly title and duration ("Balinese", 90 min)
  const service = services.find((s) => s.options.some((o) => o.id === raw.serviceId));
  const option = service?.options.find((o) => o.id === raw.serviceId);
  const price = raw.unitPrice ?? option?.price ?? 0;

  return {
    id: String(raw.serviceId),
    serviceOptionId: raw.serviceId,
    title: service?.title ?? raw.serviceName?.trim() ?? `Service #${raw.serviceId}`,
    image: raw.imagePath ? encodeURI(raw.imagePath) : service?.image,
    duration: option?.duration ?? 0,
    price,
    quantity: raw.quantity,
    date,
    time: raw.displayTime ?? toDisplayTime(raw.appointmentTime ?? ''),
    total: raw.totalPrice ?? price * raw.quantity,
  };
}

function mapCart(raw: CartResponse, services: Service[]): Cart | null {
  if (!raw?.cartId || !raw.outlet) return null;
  const date = (raw.appointmentDate ?? '').slice(0, 10);
  const items = (raw.items ?? []).map((item) => mapCartItem(item, services, date));
  return {
    id: raw.cartId,
    outlet: mapOutlet(raw.outlet),
    date,
    items,
    status: raw.status ?? 0,
    createdAt: raw.createdAt,
    total: items.reduce((sum, item) => sum + item.total, 0),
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
    // Treat 400/404 as "no cart"
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) return null;
    throw error;
  }
  return mapCart(response, await getServices());
}

// POST /confirmCart (empty body): submits the open cart for staff approval
export function confirmCart(customerId: string) {
  return cartRequest('/confirmCart', customerId, {});
}

// GET /getApprovalPendingCarts: the customer's confirmed carts waiting for staff approval, newest first
export async function getPendingCarts(customerId: string): Promise<Cart[]> {
  const response = await appointmentServiceFetch<CartResponse[]>('/getApprovalPendingCarts', {
    cache: 'no-store',
    headers: { 'x-customer-id': customerId },
  });
  const services = await getServices();
  return (Array.isArray(response) ? response : [])
    .map((raw) => mapCart(raw, services))
    .filter((cart): cart is Cart => cart !== null)
    .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
}
