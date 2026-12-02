import React from 'react';
import { Button } from "@/components/ui/Button";
import Image from 'next/image';

interface CareerHeroProps {
  handleViewOpenings: () => void;
}

export default function CareerHero({ handleViewOpenings }: CareerHeroProps) {
  return (
    <section className="relative h-[480px] w-full bg-neutral-900 overflow-hidden flex items-center justify-center text-center px-4" id="career-hero">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1920&auto=format&fit=crop"
          alt="Tranquility Spa Pool Sanctuary"
          fill
          className="object-cover opacity-60 pointer-events-none scale-102"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Subtle elegant dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/45 to-neutral-900/85" />
      </div>

      {/* Hero content aligned exactly as screenshot mockup */}
      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <p className="text-white text-xs sm:text-sm uppercase tracking-[0.2em] font-light">
          Find the career of your dreams
        </p>
        <h1 className="text-white text-[24px] sm:text-4xl md:text-5xl font-normal leading-tight tracking-tight max-w-2xl mx-auto">
          We're more than just a workplace.
        </h1>
        <p className="text-white/90 text-xs sm:text-[14px] md:text-[14.5px] leading-relaxed max-w-3xl mx-auto font-light">
          We know that finding a meaningful and rewarding job can be a long journey. 
          Our goal is to make that process as easy as possible for you, and to create a 
          work environment that's satisfying - one where you'll look forward to coming 
          to every day. Start your journey with us by browsing available jobs.
        </p>

        <div className="pt-4">
          <Button variant="unstyled" size="auto"
            onClick={handleViewOpenings}
            className="bg-[#01652f] hover:bg-[#014e24] text-white text-[13px] sm:text-[14px] font-medium py-3 px-8 rounded-md transition duration-200 shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            View Openings
          </Button>
        </div>
      </div>
    </section>
  );
}
