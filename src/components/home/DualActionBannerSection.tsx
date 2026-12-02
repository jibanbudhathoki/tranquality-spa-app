import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from "@/components/ui/Container";

export default function DualActionBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#ECEEEF]" id="gift-and-perks-section">
      {/* Full-bleed floral background */}
      <div className="absolute inset-0 z-0 bg-[#ECEEEF]">
        <Image
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1920&auto=format&fit=crop"
          alt="Spa Background flow"
          fill
          className="object-cover opacity-85 select-none filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#ECEEEF]/30" />
      </div>

      {/* Content wrapper with vertical padding for the stagger effect */}
      <Container className="relative z-10 py-10 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start max-w-6xl mx-auto">

          {/* Card 1: Gift Wellness — sits higher */}
          <div className="md:mt-0 w-full md:max-w-[420px]">
            <div className="bg-[#4D4E4F]/75 rounded-[28px] p-8 sm:p-10 border border-white/5 flex flex-col items-center shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
              {/* Card image */}
              <div className="relative w-full max-w-[280px] h-[170px] rounded-[18px] overflow-hidden shrink-0 shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop"
                  alt="Gift voucher"
                  fill
                  className="object-cover filter brightness-[0.98]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col items-center mt-6 w-full text-center">
                <h3 className="font-sans font-normal text-[20px] sm:text-[26px] text-zinc-100/95 tracking-wide leading-tight">
                  A Gift of Self-Care
                </h3>

                {/* Decorative leaf icon */}
                <div className="my-[14px] text-white/90">
                  <svg className="w-5 h-5 fill-current mx-auto" viewBox="0 0 24 24">
                    <path d="M12 5c1 2.5 2.2 4.2 3.5 4.8-1.5.5-2.5 1.8-3.5 4.2-1-2.4-2-3.7-3.5-4.2 1.3-.6 2.5-2.3 3.5-4.8z" />
                    <path d="M11 14.5c-2-.3-3.2-1-3.6-2.5 1.5.2 2.5 1 3.6 2.5z" opacity="0.8" />
                    <path d="M13 14.5c2-.3 3.2-1 3.6-2.5-1.5.2-2.5 1-3.6 2.5z" opacity="0.8" />
                  </svg>
                </div>

                <p className="text-zinc-200/90 font-sans font-light text-[14px] sm:text-[16px] leading-relaxed max-w-[280px]">
                  Pamper your loved ones with our E-Gift Cards
                </p>
              </div>

              {/* CTA Button */}
              <div className="mt-8 w-full flex justify-center">
                <Link
                  href="/gift-cards"
                  id="gift-card-banner-btn"
                  className="inline-block px-8 sm:px-12 py-4 bg-white hover:bg-neutral-50 text-[#01652F] text-[15px] sm:text-[16px] font-medium font-sans rounded-[14px] shadow-sm transition duration-200 text-center min-w-[200px]"
                >
                  Gift wellness
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Membership Privileges — pushed down to create stagger */}
          <div className="md:mt-24 lg:mt-32 w-full md:max-w-[420px] md:justify-self-end">
            <div className="bg-[#4D4E4F]/75 rounded-[28px] p-8 sm:p-10 border border-white/5 flex flex-col items-center shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
              {/* Card image */}
              <div className="relative w-full max-w-[280px] h-[170px] rounded-[18px] overflow-hidden shrink-0 shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop"
                  alt="Membership benefits"
                  fill
                  className="object-cover filter brightness-[0.98]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col items-center mt-6 w-full text-center">
                <h3 className="font-sans font-normal text-[20px] sm:text-[26px] text-zinc-100/95 tracking-wide leading-tight">
                  Top Value for Valued Members
                </h3>

                {/* Decorative leaf icon */}
                <div className="my-[14px] text-white/90">
                  <svg className="w-5 h-5 fill-current mx-auto" viewBox="0 0 24 24">
                    <path d="M12 5c1 2.5 2.2 4.2 3.5 4.8-1.5.5-2.5 1.8-3.5 4.2-1-2.4-2-3.7-3.5-4.2 1.3-.6 2.5-2.3 3.5-4.8z" />
                    <path d="M11 14.5c-2-.3-3.2-1-3.6-2.5 1.5.2 2.5 1 3.6 2.5z" opacity="0.8" />
                    <path d="M13 14.5c2-.3 3.2-1 3.6-2.5-1.5.2-2.5 1-3.6 2.5z" opacity="0.8" />
                  </svg>
                </div>

                <p className="text-zinc-200/90 font-sans font-light text-[14px] sm:text-[16px] leading-relaxed max-w-[300px]">
                  Be an esteemed Tranquility Spa member and enjoy exclusive offers.
                </p>
              </div>

              {/* CTA Button */}
              <div className="mt-8 w-full flex justify-center">
                <Link
                  href="/membership"
                  id="member-perk-banner-btn"
                  className="inline-block px-8 sm:px-12 py-4 bg-white hover:bg-neutral-50 text-[#01652F] text-[15px] sm:text-[16px] font-medium font-sans rounded-[14px] shadow-sm transition duration-200 text-center min-w-[200px]"
                >
                  Claim your privileges
                </Link>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
