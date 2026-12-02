import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { formatRupees, formatValidity } from '@/lib/membership';
import { MembershipUpgradeResult } from '@/types/membership.types';

interface MembershipSuccessViewProps {
  result: MembershipUpgradeResult;
  validityMonths: number;
}

export default function MembershipSuccessView({ result, validityMonths }: MembershipSuccessViewProps) {
  const rows = [
    { label: 'Membership', value: result.tierName },
    { label: 'Amount paid', value: formatRupees(result.amount) },
    { label: 'Validity', value: formatValidity(validityMonths) },
    { label: 'Payment reference', value: result.reference, mono: true },
  ];

  return (
    <motion.div
      key="membership-success-view"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[28px] border border-[#DDD7CD] p-8 sm:p-11 w-full text-center space-y-6 shadow-[0_24px_55px_rgba(224,218,206,0.3)]"
      id="membership-success-view"
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-10 h-10 text-[#01652F]" />
      </div>

      <div className="space-y-2">
        <h2 className="text-neutral-900 font-sans font-semibold text-[20px] sm:text-[22px]">Membership activated</h2>
        <p className="text-[14px] text-neutral-600 leading-relaxed max-w-[360px] mx-auto">
          Thank you! Your payment was received and your membership is now on your account.
        </p>
      </div>

      <dl className="bg-[#F5F2EB]/85 p-5 rounded-xl border border-[#DDD7CD] text-left text-[13px] space-y-2.5">
        {rows.map(({ label, value, mono }) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-neutral-500">{label}</dt>
            <dd className={`font-semibold text-neutral-900 text-right break-all ${mono ? 'font-mono text-[11px]' : ''}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Link
          href="/account/profile"
          className="flex-1 border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-[13px] font-semibold py-3.5 rounded-xl transition text-center"
        >
          View my account
        </Link>
        <Link
          href="/booking"
          className="flex-1 bg-[#01652f] hover:bg-[#014e24] text-white text-[13px] font-semibold py-3.5 rounded-xl transition text-center shadow-md"
        >
          Book services
        </Link>
      </div>
    </motion.div>
  );
}
