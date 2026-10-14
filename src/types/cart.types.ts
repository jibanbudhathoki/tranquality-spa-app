import { Outlet, OutletResponse } from './outlet.types';

// GET {APPOINTMENT_API_URL}/GetCart (x-customer-id). Also returns the full customer record, which we drop.
export interface CartResponse {
  cartId?: string;
  items?: Record<string, unknown>[]; // TODO: confirm the item shape; the sample cart was empty
  outlet?: OutletResponse;
  outletId?: string;
  appointmentDate?: string; // "2026-10-15T00:00:00Z"
  status?: number;
}

export interface CartItem {
  id: string; // cart line id (removeCartItem/{itemId}), or the service id when the API sends none
  serviceOptionId: number; // API service id
  title: string;
  image?: string;
  duration: number; // minutes
  price: number; // NPR per guest
  quantity: number; // number of guests (pax)
  date: string; // yyyy-MM-dd
  time: string; // e.g. "01:00 PM"
}

export interface Cart {
  id: string;
  outlet: Outlet; // one branch per cart
  date: string; // yyyy-MM-dd, the date the cart was created for
  items: CartItem[];
}

export interface AddCartItemPayload {
  serviceId: number;
  outletId: string;
  date: string;
  time: string;
  quantity: number;
  newCart: boolean;
}
