'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Check, ChevronRight, MapPin, Navigation, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import SpaIcon from '@/components/common/SpaIcon';
import { Outlet } from '@/types/outlet.types';
import { directionsUrl, formatDistance } from '@/lib/outlet-geo';

// Outlet logo (co-branded, on white) or the pagoda mark when there is none
export function OutletLogo({ outlet, size }: { outlet: Outlet; size: 'sm' | 'lg' }) {
  const box = size === 'sm' ? 'size-[52px] rounded-xl' : 'size-[68px] rounded-2xl';
  if (outlet.imageUrl) {
    return (
      <div className={`${box} relative shrink-0 overflow-hidden bg-white border border-[#ECE5DB]`}>
        <Image src={outlet.imageUrl} alt="" fill sizes="68px" className="object-contain p-0.5" />
      </div>
    );
  }
  return (
    <div className={`${box} shrink-0 flex items-center justify-center bg-gradient-to-br from-[#EEF3EF] to-[#DDE8E0] border border-[#D5E2D9]`}>
      <SpaIcon className={size === 'sm' ? 'w-6 h-6 text-[#01652F]' : 'w-8 h-8 text-[#01652F]'} />
    </div>
  );
}

interface OutletRowProps {
  outlet: Outlet;
  region?: string;
  distance?: number;
  isSelected: boolean;
  isCurrent: boolean;
  onSelect: () => void;
}

export function OutletRow({ outlet, region, distance, isSelected, isCurrent, onSelect }: OutletRowProps) {
  const subtitle = outlet.venue ?? outlet.address ?? region;
  return (
    <Button
      variant="unstyled"
      size="auto"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`w-full whitespace-normal justify-start text-left gap-3.5 p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'bg-white border-[#01652F]/35 shadow-[0_8px_24px_rgba(1,101,47,0.10)]'
          : 'bg-transparent border-transparent hover:bg-white/80 hover:border-[#ECE5DB]'
      }`}
    >
      <OutletLogo outlet={outlet} size="sm" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className={`font-lato text-[15px] leading-tight truncate ${isSelected ? 'font-bold text-[#01652F]' : 'font-semibold text-neutral-900'}`}>
            {outlet.name}
          </span>
          {isCurrent && (
            <span className="shrink-0 rounded-full bg-[#01652F]/10 text-[#01652F] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
              Your spa
            </span>
          )}
        </span>
        {subtitle && <span className="block mt-1 text-[13px] text-[#7F7F7F] leading-snug truncate">{subtitle}</span>}
        {region && subtitle !== region && (
          <span className="block mt-0.5 text-[11px] uppercase tracking-wider text-neutral-400">{region}</span>
        )}
      </span>
      {distance !== undefined ? (
        <span className="shrink-0 text-[12px] font-semibold text-[#01652F] bg-[#01652F]/8 rounded-full px-2.5 py-1">
          {formatDistance(distance)}
        </span>
      ) : (
        <ChevronRight className={`w-4 h-4 shrink-0 transition-colors ${isSelected ? 'text-[#01652F]' : 'text-neutral-300'}`} />
      )}
    </Button>
  );
}

interface OutletDetailsProps {
  outlet: Outlet;
  region?: string;
  distance?: number;
  isCurrent: boolean;
  bookDisabledReason?: string; // set when the cart is locked to another branch
  onBook: () => void;
}

export function OutletDetails({ outlet, region, distance, isCurrent, bookDisabledReason, onBook }: OutletDetailsProps) {
  const directions = directionsUrl(outlet);
  return (
    <div className="bg-white/95 backdrop-blur-md rounded-[20px] border border-[#ECE5DB] p-5 sm:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.14)]">
      <div className="flex items-start gap-4">
        <OutletLogo outlet={outlet} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {region && <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600">{region}</span>}
            {distance !== undefined && (
              <span className="text-[11px] font-semibold text-neutral-500">· {formatDistance(distance)} away</span>
            )}
          </div>
          <h3 className="font-lato font-bold text-[20px] sm:text-[22px] text-neutral-900 leading-tight mt-1">{outlet.name}</h3>
          {outlet.venue && <p className="text-[14px] text-[#7F7F7F] mt-0.5">{outlet.venue}</p>}
        </div>
        {isCurrent && (
          <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full bg-[#01652F]/10 text-[#01652F] text-[11px] font-bold px-2.5 py-1">
            <Check className="w-3.5 h-3.5" /> Your spa
          </span>
        )}
      </div>

      <div className="mt-4 space-y-2 text-[14px] text-neutral-700">
        {outlet.address && (
          <p className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#01652F]" />
            <span>{outlet.address}</span>
          </p>
        )}
        {outlet.phone && (
          <a href={`tel:${outlet.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-2.5 hover:text-[#01652F] transition-colors w-fit">
            <Phone className="w-4 h-4 shrink-0 text-[#01652F]" />
            <span>{outlet.phone}</span>
          </a>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {directions && (
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-[#01652F]/30 text-[#01652F] text-[14px] font-semibold hover:bg-[#01652F]/5 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            Get directions
          </a>
        )}
        <Button
          variant="unstyled"
          size="auto"
          onClick={onBook}
          disabled={Boolean(bookDisabledReason)}
          className={`h-11 rounded-xl bg-[#01652F] hover:bg-[#014E24] text-white text-[14px] font-semibold gap-2 shadow-sm cursor-pointer disabled:bg-neutral-300 ${directions ? '' : 'sm:col-span-2'}`}
        >
          Book at this spa
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
      {bookDisabledReason && <p className="mt-2.5 text-[12px] text-neutral-500 leading-snug">{bookDisabledReason}</p>}
    </div>
  );
}
