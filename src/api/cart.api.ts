import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { AddCartItemPayload, Cart } from '@/types/cart.types';

export const getCart = async (): Promise<Cart | null> => {
  const response = await api.get<{ cart: Cart | null }>(ENDPOINTS.cart.root);
  return response.data.cart;
};

export const addCartItem = async (payload: AddCartItemPayload): Promise<void> => {
  await api.post(ENDPOINTS.cart.items, payload);
};

export const updateCartItem = async (payload: { serviceId: number; quantity: number }): Promise<void> => {
  await api.patch(ENDPOINTS.cart.items, payload);
};

export const removeCartItem = async (itemId: string): Promise<void> => {
  await api.delete(ENDPOINTS.cart.item(itemId));
};

export const clearCart = async (): Promise<void> => {
  await api.delete(ENDPOINTS.cart.root);
};

export const confirmCart = async (): Promise<void> => {
  await api.post(ENDPOINTS.cart.confirm);
};

export const getPendingCarts = async (): Promise<Cart[]> => {
  const response = await api.get<{ carts: Cart[] }>(ENDPOINTS.cart.pending);
  return response.data.carts;
};
