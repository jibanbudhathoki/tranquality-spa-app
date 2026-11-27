import { Outlet, OutletResponse } from './outlet.types';

// Cart item as returned by GetCart / getApprovalPendingCarts. There is no separate line id.
export interface CartItemResponse {
  serviceId: number;
  serviceName?: string; // "BALINESE 90'"
  imagePath?: string;
  quantity: number;
  appointmentTime?: string; // "15:40"
  displayTime?: string; // "03:40 PM"
  unitPrice?: number;
  totalPrice?: number;
}

// GET /GetCart and each entry of GET /getApprovalPendingCarts (Bearer member token).
// Both also include the full customer record (medical history etc.), which we never pass to the browser.
export interface CartResponse {
  cartId?: string;
  items?: CartItemResponse[];
  outlet?: OutletResponse;
  outletId?: string;
  appointmentDate?: string; // "2026-10-15T00:00:00Z"
  createdAt?: string;
  updatedAt?: string;
  status?: number; // 0 = open cart, 1 = confirmed and awaiting staff approval
}

export interface CartItem {
  id: string; // the API identifies cart items by service id (used for removeCartItem/{itemId})
  serviceOptionId: number; // API service id
  title: string;
  image?: string;
  duration: number; // minutes
  price: number; // NPR per guest
  quantity: number; // number of guests (pax)
  date: string; // yyyy-MM-dd
  time: string; // e.g. "01:00 PM"
  total: number; // NPR, price x guests
}

export interface Cart {
  id: string;
  outlet: Outlet; // one branch per cart
  date: string; // yyyy-MM-dd, the date the cart was created for
  items: CartItem[];
  status: number; // 0 = open, 1 = awaiting approval
  createdAt?: string; // ISO
  total: number; // NPR
}

export interface AddCartItemPayload {
  serviceId: number;
  outletId: string;
  date: string;
  time: string;
  quantity: number;
  newCart: boolean;
}
