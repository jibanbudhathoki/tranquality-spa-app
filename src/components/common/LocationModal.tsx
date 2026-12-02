'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { useSpa } from '@/providers/spa-provider';
import { useCart } from '@/providers/cart-provider';
import { Outlet } from '@/types/outlet.types';
import { X, MapPin, Search, Lock, Loader2 } from 'lucide-react';
import OutletLogo from '@/components/common/OutletLogo';
import { motion } from 'motion/react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableOutletIds?: string[]; // e.g. branches offering a service; the others are listed but disabled
  availabilityLoading?: boolean; // availableOutletIds is still loading, so nothing can be chosen yet
  onSelect?: (outlet: Outlet) => void;
}

export default function LocationModal({
  isOpen,
  onClose,
  availableOutletIds,
  availabilityLoading = false,
  onSelect,
}: LocationModalProps) {
  const { outlets: spaOutlets, currentLocation, setCurrentLocation, settings } = useSpa();
  // Spas customers can visit (internal branches like head office are left out)
  const allOutlets = spaOutlets.filter((outlet) => outlet.customerViewable);
  const available = availableOutletIds ? new Set(availableOutletIds) : null;
  const isUnavailable = (outlet: Outlet) => Boolean(available && !available.has(outlet.id));
  // Branches that can be chosen first; sort is stable, so each group keeps the API's order
  const outlets = available ? [...allOutlets].sort((a, b) => Number(isUnavailable(a)) - Number(isUnavailable(b))) : allOutlets;
  const { lockedOutlet, lockMessage } = useCart();
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!isOpen) return null;

  const query = searchTerm.toLowerCase();
  const filteredOutlets = outlets.filter(
    (outlet) =>
      outlet.name.toLowerCase().includes(query) ||
      outlet.fullName.toLowerCase().includes(query) ||
      (outlet.address?.toLowerCase().includes(query) ?? false)
  );

  const handleSelect = (outlet: Outlet) => {
    if (availabilityLoading || isUnavailable(outlet)) return;
    if (lockedOutlet && outlet.id !== lockedOutlet.id) return;
    setCurrentLocation(outlet);
    onSelect?.(outlet);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        id="location-modal-backdrop"
        onClick={onClose} 
        className="absolute inset-0 bg-[#1E2822]/60 backdrop-blur-sm" 
      />

      {/* Content Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        id="location-modal-content"
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-neutral-50 border-b border-neutral-100 flex items-center justify-between">
          <div>
            <h3 className="font-lato font-bold text-neutral-800 text-[16px] sm:text-lg uppercase tracking-wider">
              Select Sanctuary Outlet
            </h3>
            <p className="text-xs text-[#7F7F7F] mt-0.5">
              Available at five-star hotels and luxury mountain resorts in Nepal
            </p>
          </div>
          <Button variant="unstyled" size="auto"
            id="location-modal-close"
            onClick={onClose}
            className="p-1 rounded-full text-neutral-400 hover:text-neutral-650 hover:bg-neutral-100 transition"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Search Segment */}
        <div className="p-4 border-b border-neutral-100">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
            <input
              type="text"
              id="location-search-input"
              placeholder="Search by hotel, region, or city in Nepal (e.g. Soaltee, Pokhara, Thamel)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition"
            />
          </div>
        </div>

        {lockMessage && (
          <div className="mx-4 mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-800 leading-relaxed">
            <Lock className="w-4 h-4 shrink-0 mt-0.5" />
            <p>{lockMessage}</p>
          </div>
        )}

        {availabilityLoading && (
          <div className="mx-4 mt-4 flex items-center gap-2.5 rounded-xl bg-[#01652F]/5 border border-[#01652F]/15 px-4 py-3 text-xs text-[#01652F]" aria-live="polite">
            <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
            <p>Checking which branches offer this service...</p>
          </div>
        )}

        {/* Options List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredOutlets.length > 0 ? (
            filteredOutlets.map((outlet) => {
              const isSelected = outlet.id === currentLocation?.id;
              const notOffered = isUnavailable(outlet);
              const isDisabled =
                availabilityLoading || notOffered || (Boolean(lockedOutlet) && outlet.id !== lockedOutlet?.id);
              return (
                <Button variant="unstyled" size="auto"
                  key={outlet.id}
                  id={`outlet-option-${outlet.id}`}
                  onClick={() => handleSelect(outlet)}
                  disabled={isDisabled}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-start gap-4 disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-auto ${
                    isSelected
                      ? 'bg-[#01652F]/5 border-[#01652F] text-primary'
                      : 'bg-white border-neutral-100 hover:border-[#01652F]/30 hover:bg-neutral-50/50 text-neutral-800'
                  }`}
                >
                  <OutletLogo
                    outlet={outlet}
                    size="md"
                    className={isSelected ? 'ring-2 ring-[#01652F]/40 ring-offset-1' : undefined}
                  />

                  <div className="flex-1 min-w-0">
                    <span className="font-lato font-bold text-sm tracking-wide uppercase">
                      {outlet.name}
                    </span>
                    <p className="text-xs text-[#7F7F7F] font-normal leading-relaxed mt-1">
                      {outlet.fullName}
                    </p>
                    {outlet.address && (
                      <p className="text-[10px] text-neutral-400 font-mono mt-1.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {outlet.address}
                      </p>
                    )}
                  </div>

                  {notOffered ? (
                    <span className="text-[10px] font-bold font-lato uppercase tracking-wider bg-neutral-100 text-neutral-500 border border-neutral-200 py-1 px-2.5 rounded-full mt-2 whitespace-nowrap">
                      Not offered
                    </span>
                  ) : isSelected && (
                    <span className="text-xs font-bold font-lato uppercase tracking-wider bg-primary text-white py-1 px-2.5 rounded-full mt-2">
                      Active
                    </span>
                  )}
                </Button>
              );
            })
          ) : (
            <div className="text-center py-8 sm:py-12 text-neutral-400">
              <p className="font-lato font-medium">No Tranquility Outlets Found</p>
              <p className="text-xs mt-1">Try searching for other hotels or district centers.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 text-center">
          <p className="text-[10px] text-[#7F7F7F] font-normal uppercase tracking-widest">
            Tranquility Spa Nationwide Booking Network{settings.phone && ` • Helpline: ${settings.phone}`}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
