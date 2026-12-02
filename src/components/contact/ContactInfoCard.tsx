'use client';

import React from 'react';
import { Home, Mail, Phone, MapPin } from 'lucide-react';
import { useSpa } from '@/providers/spa-provider';

// Contact details come from the CMS settings
export default function ContactInfoCard() {
  const { settings } = useSpa();

  return (
    <div className="lg:col-span-5 flex" id="contact-left-panel">
      <div className="w-full bg-[#F5F5F7] rounded-[32px] p-8 md:p-12 shadow-[0_24px_50px_rgba(0,0,0,0.04)] flex flex-col justify-between">
        
        <div className="space-y-6 sm:space-y-10">
          {/* Section Title exactly matching the typography */}
          <h1 className="text-[#1A1A1A] text-[24px] sm:text-[34px] font-bold tracking-tight text-left">
            Contact Us
          </h1>

          {/* Contact Items List */}
          <div className="space-y-8 text-left" id="contact-info-items">
            
            {/* Item 1: Spa Name */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm">
                <Home className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-[#1A1A1A] text-[15px] sm:text-[17px] font-bold tracking-tight">
                  {settings.title}
                </h3>
              </div>
            </div>

            {/* Item 2: Email Address */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm mt-0.5">
                <Mail className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-[#1A1A1A] text-[15px] sm:text-[16px] font-bold tracking-tight">
                  Email Address
                </h3>
                {settings.email ? (
                  <a href={`mailto:${settings.email}`} className="block text-neutral-500 hover:text-[#01652f] text-[14px] font-normal mt-0.5 tracking-wide break-all">
                    {settings.email}
                  </a>
                ) : (
                  <p className="text-neutral-400 text-[14px] mt-0.5">Not available</p>
                )}
              </div>
            </div>

            {/* Item 3: Phone Number */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm mt-0.5">
                <Phone className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-[#1A1A1A] text-[15px] sm:text-[16px] font-bold tracking-tight">
                  Phone Number
                </h3>
                {settings.phone ? (
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="block text-neutral-500 hover:text-[#01652f] text-[14px] font-normal mt-0.5 tracking-wide">
                    {settings.phone}
                  </a>
                ) : (
                  <p className="text-neutral-400 text-[14px] mt-0.5">Not available</p>
                )}
              </div>
            </div>

            {/* Item 4: Head Office */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm mt-0.5">
                <MapPin className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-[#1A1A1A] text-[15px] sm:text-[16px] font-bold tracking-tight">
                  Head Office
                </h3>
                <p className="text-neutral-500 text-[14px] font-normal mt-0.5 tracking-wide">
                  {settings.address ?? 'Not available'}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
