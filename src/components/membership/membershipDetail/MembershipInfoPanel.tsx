'use client';

import React from 'react';
import { MembershipTier } from '@/types/membership.types';
import { formatRupees, formatValidity } from '@/lib/membership';

interface MembershipInfoPanelProps {
  tier: MembershipTier;
}

const PAYMENT_STEPS = [
  'Log in to your Tranquility account.',
  'Select “Pay with Fonepay” to get a payment QR code.',
  'Scan it with any Fonepay-enabled banking or wallet app and approve the payment.',
  'Click “Confirm payment”. Your membership activates as soon as we receive the payment.',
];

export default function MembershipInfoPanel({ tier }: MembershipInfoPanelProps) {
  const rows = [
    { label: 'Membership', value: tier.name },
    { label: 'Category', value: tier.category },
    { label: 'Type', value: tier.subCategory },
    { label: 'Price', value: tier.price > 0 ? formatRupees(tier.price) : 'On request' },
    { label: 'Validity', value: formatValidity(tier.validityMonths) },
  ];

  return (
    <div className="space-y-8 flex flex-col justify-start" id="membership-left-col-stack">
      <div
        className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 shadow-[0_4px_25px_rgba(224,218,206,0.15)] text-left"
        id="membership-details-summary-card"
      >
        <h2 className="text-[#1A1A1A] text-[22px] sm:text-[28px] font-normal tracking-tight mb-6">
          Membership Details
        </h2>

        <dl className="space-y-4 text-[14px] sm:text-[15.5px] font-sans">
          {rows.map(({ label, value }) =>
            value ? (
              <div key={label} className="flex items-start">
                <dt className="w-28 text-neutral-600 font-light text-left shrink-0">{label} :</dt>
                <dd className="font-medium text-neutral-900 break-words">{value}</dd>
              </div>
            ) : null,
          )}
        </dl>
      </div>

      <div
        className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_4px_30px_rgba(224,218,206,0.15)] text-left"
        id="membership-how-to-pay-card"
      >
        <h2 className="text-[#1A1A1A] text-[22px] sm:text-[28px] font-normal tracking-tight">How to Pay</h2>
        <ol className="mt-6 space-y-4 text-[14px] sm:text-[15px] text-neutral-800">
          {PAYMENT_STEPS.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-[#01652f] text-white text-[12px] font-medium flex items-center justify-center shrink-0">
                {index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
