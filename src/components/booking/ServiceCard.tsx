'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import Image from 'next/image';
import { Clock, Tag, ShoppingBag } from 'lucide-react';
import { Service, ServiceOption } from '@/types/service.types';
import { formatDuration } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export const SERVICE_FALLBACK_IMAGE = '/assets/relax.jpg';

interface BookingServiceCardProps {
  service: Service;
  selectedOption: ServiceOption;
  handleOptionChange: (serviceId: string, optionId: number) => void;
  handleOpenBookingModal: (service: Service, option: ServiceOption) => void;
}

export default function BookingServiceCard({
  service,
  selectedOption,
  handleOptionChange,
  handleOpenBookingModal,
}: BookingServiceCardProps) {
  const durationLabel = formatDuration(selectedOption.duration);
  const showDurationPicker = service.options.some((option) => option.duration > 0);

  return (
    <div
      className="bg-white rounded-[24px] overflow-hidden shadow-[0_5px_22px_rgba(224,218,206,0.32)] border border-[#EBE5DC] flex flex-col justify-between transition-all hover:shadow-[0_10px_35px_rgba(224,218,206,0.48)] w-full"
      id={`booking-service-card-${service.id}`}
    >
      <div className="relative h-80 w-full overflow-hidden shrink-0 select-none">
        <Image
          src={service.image ?? SERVICE_FALLBACK_IMAGE}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-104"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
        <div className="absolute bottom-4 left-5 right-5 z-20 text-left">
          <h4 className="text-white font-sans font-semibold text-[15px] sm:text-[17px] tracking-tight leading-tight mb-1.5 drop-shadow-sm">
            {service.title}
          </h4>
          {durationLabel && (
            <div className="flex items-center gap-1 text-white/90 text-xs font-normal">
              <Clock className="w-3.5 h-3.5 stroke-[2]" />
              <span>{durationLabel}</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between gap-5 text-left bg-[#FFFFFF]">
        <div className="space-y-4">
          {showDurationPicker && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#8C928C] uppercase tracking-widest block">
              Duration
            </span>
            <div className="flex flex-wrap gap-2 select-none">
              {service.options.map((option) => {
                const isSelected = selectedOption.id === option.id;
                return (
                  <Button variant="unstyled" size="auto"
                    key={option.id}
                    onClick={() => handleOptionChange(service.id, option.id)}
                    className={`text-[12px] px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#01652f] text-white border border-[#01652f] shadow-sm'
                        : 'bg-neutral-50 hover:bg-neutral-100 border border-[#DDD7CD] text-neutral-700'
                    }`}
                  >
                    {option.duration > 0 ? `${option.duration} min` : 'Standard'}
                  </Button>
                );
              })}
            </div>
          </div>
          )}
        </div>

        <div className={`flex items-center justify-between select-none ${showDurationPicker ? 'pt-4 border-t border-[#F1EBE0]' : ''}`}>
          <div className="flex items-center gap-2 text-[#01652f]">
            <Tag className="w-4 h-4 text-[#01652f] fill-[#01652f]/10" />
            <span className="text-[14px] sm:text-[15.5px] font-extrabold tracking-tight">
              Rs {selectedOption.price}
            </span>
          </div>

          <Button variant="unstyled" size="auto"
            onClick={() => handleOpenBookingModal(service, selectedOption)}
            className="bg-[#01652f] hover:bg-[#014e24] text-white text-[12.5px] font-semibold leading-none py-2.5 px-4 rounded-xl transition duration-200 cursor-pointer shadow-sm active:scale-95 inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="size-3.5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

// Same footprint as a service card, shown while a branch's services load
export function ServiceCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-[24px] overflow-hidden shadow-[0_5px_22px_rgba(224,218,206,0.32)] border border-[#EBE5DC] flex flex-col w-full"
    >
      <Skeleton className="h-80 w-full rounded-none bg-[#EFEAE1]" />
      <div className="p-5 space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-3 w-16 bg-[#F1EDE5]" />
          <div className="flex gap-2">
            <Skeleton className="h-7 w-16 rounded-lg bg-[#F1EDE5]" />
            <Skeleton className="h-7 w-16 rounded-lg bg-[#F1EDE5]" />
            <Skeleton className="h-7 w-16 rounded-lg bg-[#F1EDE5]" />
          </div>
        </div>
        <div className="pt-4 border-t border-[#F1EBE0] flex items-center justify-between">
          <Skeleton className="h-5 w-20 bg-[#F1EDE5]" />
          <Skeleton className="h-9 w-28 rounded-xl bg-[#F1EDE5]" />
        </div>
      </div>
    </div>
  );
}
