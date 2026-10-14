'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addCartItem, clearCart, getCart, removeCartItem, updateCartItem } from '@/api/cart.api';
import { queryKeys } from '@/constants/query-keys';
import { useSpa } from '@/providers/spa-provider';
import { Cart } from '@/types/cart.types';
import { Outlet } from '@/types/outlet.types';
import CartDrawer from '@/components/cart/CartDrawer';

interface AddToCartInput {
  outlet: Outlet;
  serviceId: number;
  date: string; // yyyy-MM-dd
  time: string; // slot start, e.g. "01:00 PM"
  quantity: number;
}

interface CartContextProps {
  cart: Cart | null;
  lockedOutlet: Outlet | null; // the cart's branch; no other branch can be chosen while a cart exists
  lockMessage: string | null;
  isCartLoading: boolean;
  cartError: unknown;
  itemCount: number;
  addToCart: (input: AddToCartInput) => Promise<void>;
  isAdding: boolean;
  updateItemQuantity: (serviceId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  isUpdating: boolean; // an update, remove or clear is in progress
  isOpen: boolean;
  openCart: () => void;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

// The customer's single open cart (GetCart), locked to one branch until it is confirmed or deleted.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, outlets, currentLocation, setCurrentLocation } = useSpa();
  const queryClient = useQueryClient();
  const [isOpen, setOpen] = useState(false);

  const { data: cart = null, isPending, error } = useQuery({
    queryKey: queryKeys.cart,
    queryFn: getCart,
    enabled: Boolean(user),
    staleTime: 1000 * 30,
    retry: false,
  });

  const { mutateAsync, isPending: isAdding } = useMutation({ mutationFn: addCartItem });

  // Each change re-fetches the cart so the drawer shows the server's version
  const refreshCart = () => queryClient.invalidateQueries({ queryKey: queryKeys.cart });
  const updateMutation = useMutation({ mutationFn: updateCartItem, onSettled: refreshCart });
  const removeMutation = useMutation({ mutationFn: removeCartItem, onSettled: refreshCart });
  const clearMutation = useMutation({ mutationFn: clearCart, onSettled: refreshCart });

  const addToCart = async ({ outlet, serviceId, date, time, quantity }: AddToCartInput) => {
    if (!user) throw new Error('Please log in to book.');
    // Use the latest server cart so we don't create a second one
    const current = await queryClient.fetchQuery({ queryKey: queryKeys.cart, queryFn: getCart, staleTime: 0 });
    if (current && current.outlet.id !== outlet.id) {
      throw new Error(`Your cart is at ${current.outlet.name}. Complete or clear it to book at another branch.`);
    }

    await mutateAsync({ serviceId, outletId: outlet.id, date, time, quantity, newCart: !current });
    await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    setCurrentLocation(outlet);
  };

  const activeCart = user ? cart : null;
  // Prefer the full outlet record from getOutlet; fall back to the one embedded in the cart
  const lockedOutlet = activeCart
    ? (outlets.find((outlet) => outlet.id === activeCart.outlet.id) ?? activeCart.outlet)
    : null;
  const lockMessage = lockedOutlet
    ? `Your cart is at ${lockedOutlet.name}. Complete or clear your cart to choose another branch.`
    : null;

  // Keep the site-wide location on the cart's branch
  useEffect(() => {
    if (lockedOutlet && currentLocation?.id !== lockedOutlet.id) setCurrentLocation(lockedOutlet);
  }, [lockedOutlet, currentLocation?.id, setCurrentLocation]);

  return (
    <CartContext.Provider
      value={{
        cart: activeCart,
        lockedOutlet,
        lockMessage,
        isCartLoading: Boolean(user) && isPending,
        cartError: user ? error : null,
        itemCount: activeCart?.items.length ?? 0,
        addToCart,
        isAdding,
        updateItemQuantity: async (serviceId, quantity) => {
          await updateMutation.mutateAsync({ serviceId, quantity });
        },
        removeItem: async (itemId) => {
          await removeMutation.mutateAsync(itemId);
        },
        clearCart: async () => {
          await clearMutation.mutateAsync();
        },
        isUpdating: updateMutation.isPending || removeMutation.isPending || clearMutation.isPending,
        isOpen,
        openCart: () => setOpen(true),
        setOpen,
      }}
    >
      {children}
      {user && <CartDrawer />}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
