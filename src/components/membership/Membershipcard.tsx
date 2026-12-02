import React from 'react';
import Link from 'next/link';
import { MembershipTier } from '@/types/membership.types';
import { formatRupees, formatValidity } from '@/lib/membership';

interface MembershipCardProps {
  tier: MembershipTier;
  current?: boolean; // the logged-in member's tier
  currentActive?: boolean; // ...and it hasn't expired, so there's nothing to buy
}

export default function MembershipCard({ tier, current, currentActive }: MembershipCardProps) {
  return (
    <div 
      id={`membership-card-${tier.id}`}
      className={`bg-white rounded-[24px] border overflow-hidden ${current ? 'border-[#01652f] ring-2 ring-[#01652f]/20' : 'border-[#E3DCD2]'} shadow-[0_8px_30px_rgba(224,218,206,0.15)] hover:shadow-[0_12px_45px_rgba(224,218,206,0.3)] hover:-translate-y-0.5 transition duration-300 flex flex-col justify-between`}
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
          {current && (
            <span className="absolute top-4 left-4 bg-[#01652f] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow">
              Current membership
            </span>
          )}
        </div>

        {/* Card Content Pad */}
        <div className="p-6 sm:p-8 space-y-4">
          {tier.subCategory && (
            <span className="inline-block bg-[#01652f]/10 text-[#01652f] text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              {tier.subCategory}
            </span>
          )}
          <h3 className="text-[#1A1A1A] text-[16px] sm:text-[19px] font-normal tracking-tight leading-snug">
            {tier.name}
          </h3>

          {/* Horizontal aligned inline values */}
          <div className="flex items-center gap-7 pt-1 leading-none">
            <span className="text-[#01652f] text-[14.5px] font-medium">
              {tier.price > 0 ? formatRupees(tier.price) : 'Price on request'}
            </span>
            <span className="text-[#666666] text-[13.5px] font-light">
              Validity : {formatValidity(tier.validityMonths)}
            </span>
          </div>

        </div>
      </div>

      {/* Purchase Button Block */}
      <div className="p-6 sm:p-8 pt-0">
        <Link
          id={`btn-buy-membership-${tier.id}`}
          href={tier.purchasable || currentActive ? `/membership/${encodeURIComponent(tier.id)}` : '/contact'}
          className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-[13.5px] font-medium py-3 rounded-[10px] transition duration-200 block text-center shadow-sm active:scale-[0.98]"
        >
          {currentActive ? 'View details' : current && tier.purchasable ? 'Renew Membership' : tier.purchasable ? 'Buy Membership' : 'Enquire'}
        </Link>
      </div>

    </div>
  );
}
