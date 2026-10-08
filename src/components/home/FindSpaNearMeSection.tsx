'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { useSpa } from '@/providers/spa-provider';
import { SPA_OUTLETS } from '@/data/spa.data';
import { Container } from "@/components/ui/Container";

export default function FindSpaNearMeSection() {
  const { currentLocation, setCurrentLocation } = useSpa();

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

        {/* Interactive Nepal Outlets Map/Grid - 6 + 3 layout via flexbox wrapping */}
        <div className="flex flex-wrap justify-center gap-x-12 sm:gap-x-16 gap-y-12 max-w-5xl mx-auto px-4">
          {SPA_OUTLETS.map((outlet) => {
            const isActive = outlet.id === currentLocation.id;
            return (
              <Button variant="unstyled" size="auto"
                key={outlet.id}
                id={`near-me-btn-${outlet.id}`}
                onClick={() => setCurrentLocation(outlet)}
                className={`flex flex-col items-center justify-center transition duration-300 group cursor-pointer focus:outline-none ${
                  isActive ? 'scale-105' : 'hover:scale-105'
                }`}
                aria-label={`Select ${outlet.name}`}
              >
                <div className="w-[50px] h-[50px] text-[#01652F] shrink-0">
                  <svg className="w-full h-full fill-current" viewBox="0 0 100 100">
                    {/* Gajur (Pinnacle) / Spire */}
                    <path d="M48 5h4v4h-4z" />
                    <circle cx="50" cy="4" r="2" />
                    
                    {/* Tier 1 - Top Roof */}
                    <path d="M50 9 C43 9, 41 12, 38 18 L62 18 C59 12, 57 9, 50 9 Z" />
                    <path d="M37 18h26v2H37z" />
                    
                    {/* Tier 2 - Middle Roof */}
                    <path d="M50 20 C38 20, 34 25, 28 34 L72 34 C66 25, 62 20, 50 20 Z" />
                    <path d="M26 34h48v3H26z" />
                    
                    {/* Tier 3 - Bottom/Base Roof */}
                    <path d="M50 37 C34 37, 28 44, 20 54 L80 54 C72 44, 66 37, 50 37 Z" />
                    <path d="M18 54h64v3H18z" />

                    {/* Base Structure with doorway */}
                    <path d="M24 57h52v26H24z" />
                    {/* Arch cutout doorway */}
                    <path d="M42 83V70a8 8 0 0 1 16 0v13H42z" fill="#FFFFFF" />
                  </svg>
                </div>
                <span className="font-sans font-normal text-[#718096] text-[15px] sm:text-[16px] tracking-wide mt-3.5 text-center transition duration-200 group-hover:text-neutral-900">
                  {outlet.city}
                </span>
              </Button>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
