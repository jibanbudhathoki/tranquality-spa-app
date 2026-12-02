import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function WarmCtaBanner() {
  return (
    <section className="relative py-14 md:py-40 bg-[#1E1614] overflow-hidden" id="cta-relax-section">
      <div className="absolute inset-0 z-0 bg-[#1E1614]">
        <Image
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1920&auto=format&fit=crop"
          alt="Warm Spa bath"
          fill
          className="object-cover opacity-60 select-none filter brightness-95"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white flex flex-col items-center justify-center space-y-7">
        {/* Custom logo lotus with pedestal line sitting perfectly */}
        <div className="w-[100px] h-[75px] text-white flex flex-col items-center justify-center">
          <svg className="w-full h-full fill-current" viewBox="0 0 100 100">
            {/* Central drop-shape petal */}
            <path d="M50 25 C45 35, 43 45, 50 63 C57 45, 55 35, 50 25 Z" />
            {/* Left flanking petal */}
            <path d="M47 62 C32 50, 32 38, 41 32 C35 41, 35 52, 47 62 Z" opacity="0.95" />
            {/* Right flanking petal */}
            <path d="M53 62 C68 50, 68 38, 59 32 C65 41, 65 52, 53 62 Z" opacity="0.95" />
            {/* Pedestal underline */}
            <path d="M35 70h30v3H35z" />
          </svg>
        </div>

        <h3 className="font-sans font-normal text-white text-[22px] sm:text-[38px] md:text-[42px] tracking-tight leading-tight max-w-3xl">
          Relax. Recharge. Rejuvenate.
        </h3>

        <div className="pt-2">
          <Link
            href="/booking"
            id="bath-cta-book-btn"
            className="inline-block px-8 sm:px-12 py-3.5 bg-white hover:bg-neutral-50 text-neutral-900 text-sm sm:text-[15px] font-medium font-sans rounded-[14px] shadow-md transition duration-200 text-center min-w-[195px]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
