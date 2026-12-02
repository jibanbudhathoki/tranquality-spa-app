import React from 'react';
import Link from 'next/link';
import { Award } from 'lucide-react';
import { MemberMembership } from '@/types/auth.types';
import { formatMemberDate, formatValidity, membershipCategoryLabel, membershipStatus } from '@/lib/membership';

export function MembershipStatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider ${
        active ? 'bg-emerald-50 text-[#01652f]' : 'bg-red-50 text-red-600'
      }`}
    >
      {active ? 'Active' : 'Expired'}
    </span>
  );
}

export function daysLeftLabel(daysLeft: number | undefined): string | undefined {
  if (daysLeft === undefined) return undefined;
  if (daysLeft > 1) return `${daysLeft} days left`;
  if (daysLeft === 1) return '1 day left';
  if (daysLeft === 0) return 'Expires today';
  return `Expired ${-daysLeft} ${daysLeft === -1 ? 'day' : 'days'} ago`;
}

// The member's current tier on the profile page, or a link to the memberships when they have none
export default function MembershipStatusCard({ membership }: { membership?: MemberMembership }) {
  if (!membership) {
    return (
      <div className="text-left">
        <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">Membership</p>
        <p className="mt-1.5 text-[13.5px] text-neutral-600">You don’t have a membership yet.</p>
        <Link href="/membership" className="mt-2 inline-block text-[13px] font-semibold text-[#01652f] hover:underline">
          Explore memberships
        </Link>
      </div>
    );
  }

  const { active, daysLeft } = membershipStatus(membership);
  const category = membershipCategoryLabel(membership);
  const rows = [
    { label: 'Type', value: category || undefined },
    { label: 'Validity', value: membership.validityMonths > 0 ? formatValidity(membership.validityMonths) : undefined },
    {
      label: active ? 'Expires' : 'Expired on',
      value: membership.expiresOn ? formatMemberDate(membership.expiresOn) : 'Not set',
    },
  ];
  const remaining = daysLeftLabel(daysLeft);

  return (
    <div className="text-left">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">Membership</p>
        <MembershipStatusBadge active={active} />
      </div>

      <div className="mt-3 flex items-start gap-3">
        <span className="w-9 h-9 rounded-full bg-[#01652f]/10 text-[#01652f] flex items-center justify-center shrink-0">
          <Award className="w-[18px] h-[18px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[14.5px] font-semibold text-neutral-900 leading-snug break-words">{membership.name}</p>
          {remaining && (
            <p className={`text-[12.5px] mt-0.5 ${active ? 'text-neutral-500' : 'text-red-600'}`}>{remaining}</p>
          )}
        </div>
      </div>

      <dl className="mt-3 space-y-1.5 text-[12.5px]">
        {rows.map(({ label, value }) =>
          value ? (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-neutral-500 shrink-0">{label}</dt>
              <dd className="font-medium text-neutral-800 text-right break-words">{value}</dd>
            </div>
          ) : null,
        )}
      </dl>

      <Link
        href={active ? `/membership` : `/membership/${encodeURIComponent(membership.tierId)}`}
        className="mt-3 inline-block text-[12.5px] font-semibold text-[#01652f] hover:underline"
      >
        {active ? 'View memberships' : 'Renew membership'}
      </Link>
    </div>
  );
}
