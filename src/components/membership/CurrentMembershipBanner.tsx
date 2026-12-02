'use client';

import React from 'react';
import Link from 'next/link';
import { Award } from 'lucide-react';
import { MembershipStatusBadge, daysLeftLabel } from '@/components/account/MembershipStatusCard';
import { formatMemberDate, formatValidity, membershipCategoryLabel, membershipStatus } from '@/lib/membership';
import { MemberMembership } from '@/types/auth.types';

// "Your membership" summary for a logged-in member who has a tier
export default function CurrentMembershipBanner({ membership }: { membership: MemberMembership }) {
  const { active, daysLeft } = membershipStatus(membership);
  const category = membershipCategoryLabel(membership);
  const details = [
    category,
    membership.validityMonths > 0 ? `${formatValidity(membership.validityMonths)} validity` : '',
    membership.expiresOn
      ? `${active ? 'Expires' : 'Expired on'} ${formatMemberDate(membership.expiresOn)}`
      : 'Expiry date not set',
    daysLeftLabel(daysLeft) ?? '',
  ].filter(Boolean);

  return (
    <div
      className="bg-white rounded-[24px] border border-[#E3DCD2] shadow-[0_8px_30px_rgba(224,218,206,0.2)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 text-left"
      id="current-membership-banner"
    >
      <span className="w-12 h-12 rounded-full bg-[#01652f]/10 text-[#01652f] flex items-center justify-center shrink-0">
        <Award className="w-6 h-6" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">Your membership</p>
          <MembershipStatusBadge active={active} />
        </div>
        <p className="mt-1 text-[18px] sm:text-[21px] text-[#1A1A1A] tracking-tight break-words">{membership.name}</p>
        <p className="mt-1 text-[13px] text-neutral-600 leading-relaxed">{details.join(' · ')}</p>
      </div>
      {!active && (
        <Link
          href={`/membership/${encodeURIComponent(membership.tierId)}`}
          className="bg-[#01652f] hover:bg-[#014e24] text-white text-[13.5px] font-medium py-3 px-5 rounded-[10px] transition text-center shrink-0"
        >
          Renew membership
        </Link>
      )}
    </div>
  );
}
