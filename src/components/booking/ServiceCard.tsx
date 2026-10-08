'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import Image from 'next/image';
import { Clock, Tag } from 'lucide-react';
import { ServiceCardData } from '@/types/booking.types';

interface BookingServiceCardProps {
  service: ServiceCardData;
  selectedDur: 60 | 90 | 120;
  handleDurationChange: (serviceId: string, dur: 60 | 90 | 120) => void;
  handleOpenBookingModal: (service: ServiceCardData, dur: number) => void;
}

export default function BookingServiceCard({
  service,
  selectedDur,
  handleDurationChange,
  handleOpenBookingModal,
}: BookingServiceCardProps) {
  const displayPrice = selectedDur === 60
    ? service.basePrice60
    : selectedDur === 90
      ? service.basePrice90
      : service.basePrice120;

  return (
    <div
      className="bg-white rounded-[24px] overflow-hidden shadow-[0_5px_22px_rgba(224,218,206,0.32)] border border-[#EBE5DC] flex flex-col justify-between transition-all hover:shadow-[0_10px_35px_rgba(224,218,206,0.48)] w-full"
      id={`booking-service-card-${service.id}`}
    >
      <div className="relative h-48 w-full overflow-hidden shrink-0 select-none">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-104"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
        <div className="absolute bottom-4 left-5 right-5 z-20 text-left">
          <h4 className="text-white font-sans font-semibold text-base sm:text-[17px] tracking-tight leading-tight mb-1.5 drop-shadow-sm">
            {service.title}
          </h4>
          <div className="flex items-center gap-1 text-white/90 text-xs font-normal">
            <Clock className="w-3.5 h-3.5 stroke-[2]" />
            <span>{selectedDur} mins</span>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between gap-5 text-left bg-[#FFFFFF]">
        <div className="space-y-4">
          <p className="text-[13px] text-[#555a55] font-light leading-relaxed">
            {service.description}
          </p>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#8C928C] uppercase tracking-widest block">
              Duration
            </span>
            <div className="flex gap-2 select-none">
              {[60, 90, 120].map((dur) => {
                const isSelected = selectedDur === dur;
                return (
                  <Button variant="unstyled" size="auto"
                    key={dur}
                    onClick={() => handleDurationChange(service.id, dur as any)}
                    className={`text-[12px] px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#01652f] text-white border border-[#01652f] shadow-sm'
                        : 'bg-neutral-50 hover:bg-neutral-100 border border-[#DDD7CD] text-neutral-700'
                    }`}
                  >
                    {dur} min
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F1EBE0] flex items-center justify-between select-none">
          <div className="flex items-center gap-2 text-[#01652f]">
            <Tag className="w-4 h-4 text-[#01652f] fill-[#01652f]/10" />
            <span className="text-[15.5px] font-extrabold tracking-tight">
              Rs {displayPrice}
            </span>
          </div>

          <Button variant="unstyled" size="auto"
            onClick={() => handleOpenBookingModal(service, selectedDur)}
            className="bg-[#01652f] hover:bg-[#014e24] text-white text-[12.5px] font-semibold leading-none py-2.5 px-4 rounded-xl transition duration-200 cursor-pointer shadow-sm active:scale-95"
          >
            Book now
          </Button>
        </div>
      </div>
    </div>
  );
}
