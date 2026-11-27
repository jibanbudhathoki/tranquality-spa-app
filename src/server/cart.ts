import 'server-only';

import { format, parse } from 'date-fns';
import { Cart, CartItem, CartItemResponse, CartResponse } from '@/types/cart.types';
import { Service } from '@/types/service.types';
import { appointmentServiceFetch } from './appointment-service';
import { ApiError } from './http';
import { mapOutlet } from './outlets';
import { getServices } from './services';
import { requireSessionToken } from './session';

// Response shapes aren't documented yet; some Appointment Service calls report failure in a 200 body.
interface AppointmentResult {
  isSuccess?: boolean;
  IsSuccess?: boolean;
  result?: unknown;
}

// Cart calls identify the customer by the member's IMS login token, sent as a Bearer token
// (as the Postman collection does).
// POST with a JSON body, or GET when there is no body (removeCartItem and clearCart are GETs on the API)
async function cartRequest(path: string, body?: unknown): Promise<unknown> {
  const response = await appointmentServiceFetch<AppointmentResult>(path, {
    method: body === undefined ? 'GET' : 'POST',
    cache: 'no-store',
    token: await requireSessionToken(),
    json: body,
  });
  if (response?.isSuccess === false || response?.IsSuccess === false) {
    throw new ApiError(typeof response.result === 'string' ? response.result : `${path} failed`, 400);
  }
  return response;
}

// POST /createCart { outletId, appointmentDate: yyyy-MM-dd }. One open cart per customer.
export function createCart(outletId: string, date: string) {
  return cartRequest('/createCart', { outletId, appointmentDate: date });
}

// POST /addItemToCart { serviceId, quantity, appointmentTime: "HH:mm", outletId, appointmentDate }
export function addItemToCart(
  item: { serviceId: number; quantity: number; time: string; outletId: string; date: string },
) {
  return cartRequest('/addItemToCart', {
    serviceId: item.serviceId,
    quantity: item.quantity,
    appointmentTime: item.time,
    outletId: item.outletId,
    appointmentDate: item.date,
  });
}

// POST /updateCartItem { serviceId, quantity }. The API matches the cart line by serviceId.
export function updateCartItem(serviceId: number, quantity: number) {
  return cartRequest('/updateCartItem', { serviceId, quantity });
}

// GET /removeCartItem/{itemId}, where itemId is the cart line id (not the service id)
export function removeCartItem(itemId: string) {
  return cartRequest(`/removeCartItem/${encodeURIComponent(itemId)}`);
}

// GET /clearCart deletes the customer's whole open cart
export function clearCart() {
  return cartRequest('/clearCart');
}

// Removes a line, then deletes the cart if that was the last one, so an empty cart
// doesn't keep the customer locked to its branch and date. Returns true when the cart was cleared.
export async function removeCartItemAndClearIfEmpty(itemId: string): Promise<boolean> {
  await removeCartItem(itemId);
  const cart = await getCart();
  if (!cart || cart.items.length > 0) return false;
  await clearCart();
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
export async function getCart(): Promise<Cart | null> {
  let response: CartResponse;
  try {
    response = await appointmentServiceFetch<CartResponse>('/GetCart', {
      cache: 'no-store',
      token: await requireSessionToken(),
    });
  } catch (error) {
    // Treat 400/404 as "no cart"
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) return null;
    throw error;
  }
  return mapCart(response, await getServices());
}

// POST /confirmCart (empty body): submits the open cart for staff approval
export function confirmCart() {
  return cartRequest('/confirmCart', {});
}

// GET /getApprovalPendingCarts: the customer's confirmed carts waiting for staff approval, newest first
export async function getPendingCarts(): Promise<Cart[]> {
  const response = await appointmentServiceFetch<CartResponse[]>('/getApprovalPendingCarts', {
    cache: 'no-store',
    token: await requireSessionToken(),
  });
  const services = await getServices();
  return (Array.isArray(response) ? response : [])
    .map((raw) => mapCart(raw, services))
    .filter((cart): cart is Cart => cart !== null)
    .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
}
