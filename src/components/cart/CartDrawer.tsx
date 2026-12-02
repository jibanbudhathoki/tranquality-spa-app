'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { CalendarDays, Clock, MapPin, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import OutletLogo from '@/components/common/OutletLogo';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/providers/cart-provider';
import { formatDuration } from '@/lib/utils';
import { SERVICE_FALLBACK_IMAGE } from '@/components/booking/ServiceCard';
import { getApiErrorMessage } from '@/api/client';
import { MAX_GUESTS } from '@/constants/booking';
import { CartItem } from '@/types/cart.types';

const STEPPER_BUTTON =
  'w-7 h-7 rounded-full border border-[#DDD7CD] bg-white flex items-center justify-center text-neutral-700 hover:bg-neutral-50 transition cursor-pointer disabled:opacity-40 disabled:cursor-default';

interface CartItemRowProps {
  item: CartItem;
  disabled: boolean;
  onChangeGuests: (quantity: number) => void;
  onRemove: () => void;
}

function CartItemRow({ item, disabled, onChangeGuests, onRemove }: CartItemRowProps) {
  return (
    <div className="bg-white rounded-[18px] border border-[#ECE5DB] p-3 shadow-[0_4px_16px_rgba(224,218,206,0.25)]">
      <div className="flex gap-3">
        <div className="relative w-20 h-20 rounded-[12px] overflow-hidden shrink-0 bg-neutral-100">
          <Image src={item.image ?? SERVICE_FALLBACK_IMAGE} alt={item.title} fill sizes="80px" className="object-cover" />
        </div>
        <div className="flex-1 min-w-0 text-left">
          <div className="flex items-start gap-2">
            <p className="flex-1 text-[14px] font-semibold text-neutral-900 leading-snug line-clamp-2">{item.title}</p>
            <Button
              variant="unstyled"
              size="auto"
              onClick={onRemove}
              disabled={disabled}
              aria-label={`Remove ${item.title}`}
              className="p-1 -mt-0.5 -mr-0.5 rounded-full text-neutral-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer disabled:opacity-40"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
          <div className="mt-1.5 space-y-1 text-[12px] text-neutral-500">
            <p className="flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" />
              {format(parseISO(item.date), 'EEE, d MMM')}
              {item.time && <> · {item.time}</>}
            </p>
            {item.duration > 0 && (
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(item.duration)}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-[#F1EBE0] flex items-center justify-between">
        <div className="flex items-center gap-2.5 select-none">
          <span className="text-[12px] text-neutral-500 mr-1">Guests</span>
          <Button
            variant="unstyled"
            size="auto"
            onClick={() => onChangeGuests(item.quantity - 1)}
            disabled={disabled || item.quantity <= 1}
            aria-label="Fewer guests"
            className={STEPPER_BUTTON}
          >
            <Minus className="size-3.5" />
          </Button>
          <span className="w-5 text-center text-[14px] font-bold text-neutral-900">{item.quantity}</span>
          <Button
            variant="unstyled"
            size="auto"
            onClick={() => onChangeGuests(item.quantity + 1)}
            disabled={disabled || item.quantity >= MAX_GUESTS}
            aria-label="More guests"
            className={STEPPER_BUTTON}
          >
            <Plus className="size-3.5" />
          </Button>
        </div>
        <p className="text-[14px] font-bold text-[#01652f] whitespace-nowrap">Rs {item.total}</p>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    isOpen,
    setOpen,
    isCartLoading,
    cartError,
    updateItemQuantity,
    removeItem,
    clearCart,
    confirmCart,
    isConfirming,
    isUpdating,
  } = useCart();
  const [actionError, setActionError] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const items = cart?.items ?? [];
  const subtotal = cart?.total ?? 0;
  const isBusy = isUpdating || isConfirming;

  const run = async (action: () => Promise<void>, fallback: string) => {
    setActionError('');
    try {
      await action();
    } catch (error) {
      setActionError(getApiErrorMessage(error, fallback));
    }
  };

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) {
      setConfirmClear(false);
      setActionError('');
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-[420px] bg-[#F5F2EB] p-0 gap-0 border-l border-[#E0D9CD]">
        {/* Header */}
        <div className="px-6 pt-6 pb-5 bg-white border-b border-[#ECE5DB]">
          <SheetTitle className="font-sans font-medium text-[18px] sm:text-[22px] text-neutral-900 tracking-tight flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#01652f]" />
            Your Cart
          </SheetTitle>
          <SheetDescription className="mt-1.5 text-[13px] text-[#556259] flex items-center gap-2">
            {cart ? (
              <>
                <OutletLogo outlet={cart.outlet} size="xs" />
                <span className="truncate">{cart.outlet.name}</span>
              </>
            ) : (
              'Services you add will appear here.'
            )}
          </SheetDescription>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {isCartLoading ? (
            <p className="text-center py-10 sm:py-16 text-[13px] text-neutral-500">Loading your cart...</p>
          ) : cartError ? (
            <p className="text-center py-10 sm:py-16 px-6 text-[13px] text-red-600">
              {getApiErrorMessage(cartError, 'Could not load your cart. Please try again.')}
            </p>
          ) : items.length === 0 ? (
            <div className="text-center py-10 sm:py-16 px-6">
              <div className="w-14 h-14 rounded-full bg-white border border-[#ECE5DB] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6 text-neutral-400" />
              </div>
              <p className="mt-4 text-[14px] font-medium text-neutral-700">Your cart is empty</p>
              <p className="mt-1 text-[12.5px] text-neutral-500">Choose a treatment and time to get started.</p>
            </div>
          ) : (
            items.map((item, index) => (
              <CartItemRow
                key={`${item.id}-${index}`}
                item={item}
                disabled={isBusy}
                onChangeGuests={(quantity) =>
                  run(() => updateItemQuantity(item.serviceOptionId, quantity), 'Could not update this item. Please try again.')
                }
                onRemove={() => run(() => removeItem(item.id), 'Could not remove this item. Please try again.')}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-[#ECE5DB] px-6 py-5 space-y-3">
          {actionError && <p className="text-[12.5px] text-red-600 font-medium">{actionError}</p>}

          {items.length > 0 && (
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-neutral-600">Subtotal</span>
              <span className="font-bold text-neutral-900">Rs {subtotal}</span>
            </div>
          )}
          <Link
            href="/booking"
            onClick={() => handleOpenChange(false)}
            className="block w-full text-center h-[48px] leading-[48px] rounded-[14px] border border-[#DDD7CD] bg-white text-neutral-800 text-[14px] font-semibold hover:bg-neutral-50 transition"
          >
            {items.length > 0 ? 'Add More Services' : 'Browse Services'}
          </Link>
          {items.length > 0 && (
            <>
              <Button
                variant="unstyled"
                size="auto"
                disabled={isBusy}
                onClick={() =>
                  run(async () => {
                    await confirmCart();
                    handleOpenChange(false);
                    router.push('/account/bookings?confirmed=1');
                  }, 'Could not confirm your booking. Please try again.')
                }
                className="w-full h-[48px] rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white text-[14px] font-semibold shadow-md transition cursor-pointer disabled:bg-neutral-300 disabled:cursor-default"
              >
                {isConfirming ? 'Confirming...' : 'Confirm Booking'}
              </Button>
              <p className="text-[11.5px] text-neutral-500 text-center">
                The spa will review your booking. You can pay once it&apos;s approved.
              </p>
            </>
          )}

          {/* A cart can exist with no items and still locks the branch, so allow clearing it either way */}
          {cart &&
            (confirmClear ? (
              <div className="flex items-center justify-between gap-3 rounded-[14px] bg-red-50 border border-red-200 px-4 py-3">
                <p className="text-[12.5px] text-red-700">Remove everything from your cart?</p>
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="unstyled"
                    size="auto"
                    onClick={() => setConfirmClear(false)}
                    disabled={isBusy}
                    className="h-8 px-3 rounded-[10px] bg-white border border-[#DDD7CD] text-[12px] font-semibold text-neutral-700 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="unstyled"
                    size="auto"
                    onClick={() =>
                      run(async () => {
                        await clearCart();
                        setConfirmClear(false);
                      }, 'Could not clear your cart. Please try again.')
                    }
                    disabled={isBusy}
                    className="h-8 px-3 rounded-[10px] bg-red-600 hover:bg-red-700 text-[12px] font-semibold text-white cursor-pointer disabled:opacity-60"
                  >
                    {isUpdating ? 'Clearing...' : 'Clear Cart'}
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                variant="unstyled"
                size="auto"
                onClick={() => setConfirmClear(true)}
                disabled={isBusy}
                className="w-full text-[12.5px] font-semibold text-red-600 hover:underline inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                Clear cart{cart.items.length === 0 && ` (unlocks ${cart.outlet.name})`}
              </Button>
            ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
