'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format, parseISO } from 'date-fns';
import { addCartItem, clearCart, confirmCart, getCart, removeCartItem, updateCartItem } from '@/api/cart.api';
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
  confirmCart: () => Promise<void>; // submit for staff approval
  isConfirming: boolean;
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
  // A confirmed cart leaves GetCart (unlocking branch and date) and appears in the pending list
  const confirmMutation = useMutation({
    mutationFn: confirmCart,
    onSettled: () => {
      refreshCart();
      queryClient.invalidateQueries({ queryKey: queryKeys.pendingCarts });
    },
  });

  const addToCart = async ({ outlet, serviceId, date, time, quantity }: AddToCartInput) => {s
    // No client-side login check: `user` is null both when logged out and while the session is still loading
    // or failed to load. The cart API checks the session cookie and answers 401 "Please log in to book."
    // Use the latest server cart so we don't create a second one
    const current = await queryClient.fetchQuery({ queryKey: queryKeys.cart, queryFn: getCart, staleTime: 0 });
    if (current && current.outlet.id !== outlet.id) {
      throw new Error(`Your cart is at ${current.outlet.name}. Complete or clear it to book at another branch.`);
    }
    if (current?.date && current.date !== date) {
      throw new Error('Your cart is booked for another date. Complete or clear it to book a different date.');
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
    ? `Your cart is at ${lockedOutlet.name}${activeCart?.date ? ` on ${format(parseISO(activeCart.date), 'd MMM yyyy')}` : ''}. Complete or clear your cart to choose another branch or date.`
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
        confirmCart: async () => {
          await confirmMutation.mutateAsync();
        },
        isConfirming: confirmMutation.isPending,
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
