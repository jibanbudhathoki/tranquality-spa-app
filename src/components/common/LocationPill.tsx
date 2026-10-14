'use client';

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import LocationModal from '@/components/common/LocationModal';
import { useSpa } from '@/providers/spa-provider';
import { useCart } from '@/providers/cart-provider';
import { cn } from '@/lib/utils';
import { Outlet } from '@/types/outlet.types';

interface LocationPillProps {
  className?: string;
  outlets?: Outlet[]; // restrict the choices; defaults to all outlets
  selected?: Outlet | null; // what to display; defaults to the site-wide location
  placeholder?: string;
  onSelect?: (outlet: Outlet) => void;
  locked?: boolean; // show the selection but don't allow changing it (e.g. the cart's branch)
  lockedReason?: string;
}

// Outlet selector pill used outside the homepage; opens the shared LocationModal.
export default function LocationPill({
  className,
  outlets,
  selected,
  placeholder = 'Select a location',
  onSelect,
  locked = false,
  lockedReason,
}: LocationPillProps) {
  const { currentLocation } = useSpa();
  const { lockedOutlet, lockMessage } = useCart();
  const shown = lockedOutlet ?? (selected === undefined ? currentLocation : selected);
  const isLocked = locked || Boolean(lockedOutlet);
  const lockTitle = lockMessage ?? lockedReason;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="unstyled"
        size="auto"
        onClick={() => !isLocked && setIsOpen(true)}
        aria-haspopup={isLocked ? undefined : 'dialog'}
        aria-disabled={isLocked || undefined}
        title={isLocked ? lockTitle : undefined}
        className={cn(
          'inline-flex items-center justify-between gap-8 min-w-[260px] max-w-full bg-[#F6F3EA] pl-5 pr-4 py-3 rounded-full shadow-[0_6px_20px_rgba(120,105,80,0.18)] transition select-none',
          isLocked ? 'cursor-default' : 'hover:bg-[#F1EDE2] cursor-pointer',
          className,
        )}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {/* Filled pin with a hollow centre */}
          <svg className="size-5 shrink-0 text-neutral-900" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.75a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5z"
            />
          </svg>
          <span className="font-lato font-normal text-[15px] text-neutral-900 truncate">
            {shown?.name ?? placeholder}
          </span>
        </span>
        {isLocked ? (
          <Lock className="size-4 shrink-0 text-neutral-500" strokeWidth={2.5} />
        ) : (
          <ChevronDown className="size-5 shrink-0 text-neutral-900" strokeWidth={2.5} />
        )}
      </Button>

      {/* Portal so the fixed modal isn't trapped by transformed (animated) ancestors */}
      {isOpen && createPortal(
          <LocationModal isOpen onClose={() => setIsOpen(false)} outlets={outlets} onSelect={onSelect} />,
          document.body,
        )}
    </>
  );
}
