'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { useSpa } from '@/providers/spa-provider';
import { useCart } from '@/providers/cart-provider';
import { Container } from "@/components/ui/Container";

export default function FindSpaNearMeSection() {
  const { outlets, currentLocation, setCurrentLocation } = useSpa();
  const { lockedOutlet, lockMessage } = useCart();

  return (
    <section className="py-20 bg-white" id="near-me-section">
      <Container>
        
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-16">
          <span className="text-sm font-sans font-normal text-neutral-800 tracking-wide block">
            40+ Spa Outlets across Nepal
          </span>
          <h2 className="font-sans font-normal text-3xl sm:text-[38px] text-neutral-900 tracking-tight">
            Find A Spa Near Me
          </h2>
          <p className="text-[#718096] font-sans font-light text-sm sm:text-[16px] leading-relaxed max-w-3xl mx-auto">
            We have a strong nationwide presence, with outlets in five-star hotels, malls, high-end streets, and other prime locations.<br />
            Find your nearest wellness escape today!
          </p>
        </div>

        {/* Fixed-width items, max 6 per row; flex centers the last partial row */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 max-w-[870px] mx-auto">
          {outlets.map((outlet) => {
            const isActive = outlet.id === currentLocation?.id;
            const isDisabled = Boolean(lockedOutlet) && outlet.id !== lockedOutlet?.id;
            return (
              <Button variant="unstyled" size="auto"
                key={outlet.id}
                id={`near-me-btn-${outlet.id}`}
                onClick={() => !isDisabled && setCurrentLocation(outlet)}
                disabled={isDisabled}
                title={isDisabled ? (lockMessage ?? undefined) : undefined}
                className={`w-[120px] whitespace-normal flex flex-col items-center justify-start transition duration-300 group cursor-pointer focus:outline-none disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                  isActive ? 'scale-105' : 'hover:scale-105'
                }`}
                aria-label={`Select ${outlet.fullName}`}
              >
                <div className="w-[50px] h-[50px] text-[#01652F] shrink-0">
                  <svg className="size-full fill-current" viewBox="0 0 34 32" aria-hidden="true">
                    {/* Roof: bell with finial, then flared eave */}
                    <path d="M15.5 0h3L20 2c2 1 3.5 2.5 3.5 6h-13c0-3.5 1.5-5 3.5-6z" />
                    <path d="M5 8h24v3l-1 2H6l-1-2z" />
                    {/* Base with lip and foot; arched doorway cut out */}
                    <path fillRule="evenodd" d="M0 16h34v3.5l-2 .5v9l2 .5V32H0v-2.5l2-.5v-9l-2-.5zM11 32v-4a6 6 0 0 1 12 0v4z" />
                    {/* Door inside the arch */}
                    <path d="M13.5 32v-2.5a3.5 3.5 0 0 1 7 0V32z" />
                  </svg>
                </div>
                <span className={`font-sans font-normal text-[15px] sm:text-[16px] tracking-wide mt-3.5 text-center leading-snug line-clamp-2 transition duration-200 group-hover:text-neutral-900 ${
                  isActive ? 'text-neutral-900' : 'text-[#718096]'
                }`}>
                  {outlet.name}
                </span>
              </Button>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
