import React from 'react';
import Link from 'next/link';

interface Membership {
  id: string;
  title: string;
  price: string;
  durationMonths: number;
  discountRate: string;
}

interface MembershipCardProps {
  mem: Membership;
}

export default function MembershipCard({ mem }: MembershipCardProps) {
  return (
    <div 
      id={`membership-card-${mem.id}`}
      className="bg-white rounded-[24px] border border-[#E3DCD2] overflow-hidden shadow-[0_8px_30px_rgba(224,218,206,0.15)] hover:shadow-[0_12px_45px_rgba(224,218,206,0.3)] hover:-translate-y-0.5 transition duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Authentic Luxury Pool Image matching mockup */}
        <div className="relative aspect-[1.58/1] w-full bg-neutral-100">
          <picture>
            <img 
              src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop"
              alt="Tranquility Luxury Spa Pool"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </picture>
        </div>

        {/* Card Content Pad */}
        <div className="p-6 sm:p-8 space-y-4">
          <h2 className="text-[#1A1A1A] text-[19px] font-normal tracking-tight leading-none">
            {mem.title}
          </h2>

          {/* Horizontal aligned inline values */}
          <div className="flex items-center gap-7 pt-1 leading-none">
            <span className="text-[#01652f] text-[14.5px] font-medium">
              Rs {mem.price}
            </span>
            <span className="text-[#666666] text-[13.5px] font-light">
              Validity : {mem.durationMonths} months
            </span>
          </div>

          {/* Standard promo line subtext */}
          <p className="text-[#444444] text-[13.5px] font-light pt-0.5 leading-snug">
            {mem.discountRate}
          </p>
        </div>
      </div>

      {/* Purchase Button Block */}
      <div className="p-6 sm:p-8 pt-0">
        <Link
          id={`btn-buy-membership-${mem.id}`}
          href={`/membership/${mem.id}`}
          className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-[13.5px] font-medium py-3 rounded-[10px] transition duration-200 block text-center shadow-sm active:scale-[0.98]"
        >
          Buy Membership
        </Link>
      </div>

    </div>
  );
}
