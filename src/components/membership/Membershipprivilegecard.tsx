'use client';

import React from 'react';
import Link from 'next/link';
import { MembershipTier } from '@/types/membership.types';
import { formatRupees, formatValidity } from '@/lib/membership';

interface MembershipPrivilegeCardProps {
  tier: MembershipTier;
}

export default function MembershipPrivilegeCard({ tier }: MembershipPrivilegeCardProps) {
  const details = [tier.category, tier.subCategory, `Valid for ${formatValidity(tier.validityMonths)}`].filter(
    (detail): detail is string => Boolean(detail),
  );

  return (
    <div
      id={`membership-card-${tier.id}`}
      className="h-full bg-white rounded-[20px] lg:rounded-[24px] shadow-[0_16px_50px_rgba(0,0,0,0.12)] text-neutral-800 flex flex-col justify-between p-5 sm:p-7 lg:p-[40px] transform lg:hover:-translate-y-1.5 transition duration-300 border border-neutral-100 lg:min-h-[550px]"
    >
      <div>
        <h3 className="font-sans font-medium text-neutral-900 text-[18px] sm:text-[21px] lg:text-[25px] tracking-tight leading-snug mb-2 lg:mb-3">
          {tier.name}
        </h3>

        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-[#01652F] font-semibold text-[22px] sm:text-[28px] lg:text-[36px] tracking-tight leading-none">
            {tier.price > 0 ? formatRupees(tier.price) : 'On request'}
          </span>
          {tier.price > 0 && (
            <span className="text-neutral-500 font-sans text-[13px] lg:text-[16px] font-normal">
              /package
            </span>
          )}
        </div>

        <ul className="mt-4 lg:mt-8 space-y-2 lg:space-y-[14px] text-neutral-950 font-sans text-[13.5px] sm:text-[14px] lg:text-[16px] leading-relaxed">
          {details.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5">
              <span className="text-neutral-950 font-bold text-[14px] lg:text-lg select-none shrink-0">
                •
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 lg:pt-8">
        <p className="text-[12px] lg:text-[14px] text-neutral-850 font-sans font-normal leading-relaxed mb-3 lg:mb-6">
          T&C Apply
        </p>
        <Link
          id={`membership-unlock-${tier.id}`}
          href={tier.purchasable ? `/membership/${encodeURIComponent(tier.id)}` : '/contact'}
          className="block w-full text-center py-3 lg:py-4 bg-[#01652F] hover:bg-[#014E24] text-white text-[14px] lg:text-[16px] font-medium font-sans rounded-[12px] transition duration-200 shadow-sm"
        >
          {tier.purchasable ? 'Unlock Membership Benefits' : 'Enquire'}
        </Link>
      </div>
    </div>
  );
}
