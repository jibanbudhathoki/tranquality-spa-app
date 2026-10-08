'use client';

import React from 'react';
import Link from 'next/link';
import { SpaMembership } from '@/types/membership.types';

interface MembershipPrivilegeCardProps {
  mem: SpaMembership;
}

export default function MembershipPrivilegeCard({ mem }: MembershipPrivilegeCardProps) {
  return (
    <div
      id={`membership-card-${mem.id}`}
      className="bg-white rounded-[24px] shadow-[0_16px_50px_rgba(0,0,0,0.12)] text-neutral-800 flex flex-col justify-between p-8 sm:p-[40px] transform hover:-translate-y-1.5 transition duration-300 border border-neutral-100 min-h-[550px]"
    >
      <div>
        <h3 className="font-sans font-medium text-neutral-900 text-2xl sm:text-[25px] tracking-tight leading-snug mb-3">
          {mem.title}
        </h3>

        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-[#01652F] font-semibold text-[34px] sm:text-[36px] tracking-tight leading-none">
            Rs {mem.price.toLocaleString()}
          </span>
          <span className="text-neutral-500 font-sans text-sm sm:text-[16px] font-normal">
            /package
          </span>
        </div>

        <p className="text-neutral-700 font-sans text-sm sm:text-[15px] font-normal leading-relaxed mb-8">
          {mem.discountRate}
        </p>

        <ul className="space-y-[14px] text-neutral-950 font-sans text-[15px] sm:text-[16px] leading-relaxed">
          {mem.benefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="text-neutral-950 font-bold text-lg select-none shrink-0">
                •
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-8">
        <p className="text-[13px] sm:text-[14px] text-neutral-850 font-sans font-normal leading-relaxed mb-6">
          T&C Apply
        </p>
        <Link
          id={`membership-unlock-${mem.id}`}
          href={`/membership/${mem.id}`}
          className="block w-full text-center py-4 bg-[#01652F] hover:bg-[#014E24] text-white text-[15px] sm:text-[16px] font-medium font-sans rounded-[12px] transition duration-200 shadow-sm"
        >
          Unlock Membership Benefits
        </Link>
      </div>
    </div>
  );
}
