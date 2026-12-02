'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Clock, QrCode, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import MembershipSuccessView from '@/components/membership/membershipDetail/MembershipSuccessView';
import { getApiErrorMessage } from '@/api/client';
import { useSession } from '@/hooks/use-auth';
import { useConfirmMembershipPayment, useCreateMembershipPayment } from '@/hooks/use-memberships';
import { formatMemberDate, formatRupees, membershipStatus } from '@/lib/membership';
import { MembershipPayment, MembershipTier } from '@/types/membership.types';

const SECONDARY_BUTTON =
  'border border-[#01652f] text-[#01652f] hover:bg-[#01652f]/5 disabled:opacity-60 text-[14px] py-3 px-5 rounded-lg transition duration-200 cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 font-medium font-sans h-12';

const PRIMARY_BUTTON =
  'bg-[#01652f] hover:bg-[#014e24] disabled:opacity-60 text-white text-[14.5px] py-3 px-5 rounded-lg transition duration-200 cursor-pointer shadow-md w-full sm:w-auto sm:min-w-[240px] flex items-center justify-center gap-2 font-medium font-sans h-12';

function useSecondsLeft(expiresAt: string | undefined) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [expiresAt]);
  return expiresAt ? Math.max(0, Math.round((Date.parse(expiresAt) - now) / 1000)) : 0;
}

const formatCountdown = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export default function MembershipPaymentForm({ tier }: { tier: MembershipTier }) {
  const { data: user, isPending: isSessionLoading } = useSession();
  const [payment, setPayment] = useState<MembershipPayment | null>(null);

  const createPayment = useCreateMembershipPayment();
  const confirmPayment = useConfirmMembershipPayment();
  const secondsLeft = useSecondsLeft(payment?.expiresAt);

  const startPayment = () => {
    confirmPayment.reset();
    createPayment.mutate(tier.id, { onSuccess: setPayment });
  };

  if (confirmPayment.data) {
    return <MembershipSuccessView result={confirmPayment.data} validityMonths={tier.validityMonths} />;
  }

  const isExpired = Boolean(payment) && secondsLeft === 0;

  let body: React.ReactNode;
  const ownMembership = user?.membership?.tierId === tier.id ? user.membership : undefined;

  if (ownMembership && membershipStatus(ownMembership).active && !payment) {
    body = (
      <div className="space-y-5">
        <p className="text-[14px] text-neutral-700 leading-relaxed">
          This is your current membership
          {ownMembership.expiresOn ? <>, valid until <strong>{formatMemberDate(ownMembership.expiresOn)}</strong></> : null}.
          You can renew it here once it expires.
        </p>
        <Link href="/account/profile" className={PRIMARY_BUTTON}>
          View my account
        </Link>
      </div>
    );
  } else if (!tier.purchasable) {
    body = (
      <div className="space-y-5">
        <p className="text-[14px] text-neutral-700 leading-relaxed">
          This membership can’t be bought online yet. Please contact us and we’ll help you join.
        </p>
        <Link href="/contact" className={PRIMARY_BUTTON}>
          Contact us
        </Link>
      </div>
    );
  } else if (isSessionLoading) {
    body = <p className="text-[14px] text-neutral-600">Loading…</p>;
  } else if (!user) {
    body = (
      <div className="space-y-5">
        <p className="text-[14px] text-neutral-700 leading-relaxed">
          Please log in to buy this membership. It will be added to your Tranquility account.
        </p>
        <Link
          href={`/account/login?redirect=${encodeURIComponent(`/membership/${encodeURIComponent(tier.id)}`)}`}
          className={PRIMARY_BUTTON}
        >
          Log in to continue
        </Link>
      </div>
    );
  } else if (!payment) {
    body = (
      <div className="space-y-5">
        <div className="bg-white/70 rounded-xl border border-[#DDD7CD] p-5 text-[14px] space-y-2">
          <div className="flex justify-between gap-4">
            <span className="text-neutral-600">Member</span>
            <span className="font-medium text-neutral-900 text-right">{user.fullName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-neutral-600">Price</span>
            <span className="font-semibold text-[#01652f]">{tier.price > 0 ? formatRupees(tier.price) : 'On request'}</span>
          </div>
          {tier.chargeAmount !== tier.price && (
            <div className="flex justify-between gap-4">
              <span className="text-neutral-600">You pay now (test)</span>
              <span className="font-semibold text-neutral-900">{formatRupees(tier.chargeAmount)}</span>
            </div>
          )}
        </div>
        {createPayment.error && <ErrorLine message={getApiErrorMessage(createPayment.error)} />}
        <Button variant="unstyled" size="auto" type="button" onClick={startPayment} disabled={createPayment.isPending} className={PRIMARY_BUTTON}>
          {createPayment.isPending ? <Clock className="w-4 h-4 animate-spin" /> : <QrCode className="w-4 h-4" />}
          <span>{createPayment.isPending ? 'Generating QR…' : 'Pay with Fonepay'}</span>
        </Button>
      </div>
    );
  } else {
    body = (
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-[#DDD7CD] p-5 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- data URL, nothing for next/image to optimise */}
          <img
            src={payment.qrImage}
            alt={`Fonepay QR code for ${formatRupees(payment.amount)}`}
            className={`w-56 h-56 sm:w-64 sm:h-64 ${isExpired ? 'opacity-25' : ''}`}
          />
          <p className="text-[15px] font-semibold text-[#01652f]">{formatRupees(payment.amount)}</p>
        </div>

        {isExpired ? (
          <ErrorLine message="This QR code has expired. If you already paid, click Confirm payment. Otherwise, generate a new QR." />
        ) : (
          <StatusLine>
            Scan with your banking or wallet app and pay. Then click <strong>Confirm payment</strong>. QR valid for{' '}
            {formatCountdown(secondsLeft)}.
          </StatusLine>
        )}

        {confirmPayment.error && <ErrorLine message={getApiErrorMessage(confirmPayment.error)} />}
        {createPayment.error && <ErrorLine message={getApiErrorMessage(createPayment.error)} />}

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="unstyled"
            size="auto"
            type="button"
            onClick={() => confirmPayment.mutate()}
            disabled={confirmPayment.isPending}
            className={PRIMARY_BUTTON}
          >
            {confirmPayment.isPending ? <Clock className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{confirmPayment.isPending ? 'Checking payment…' : 'Confirm payment'}</span>
          </Button>
          <Button
            variant="unstyled"
            size="auto"
            type="button"
            onClick={startPayment}
            disabled={createPayment.isPending || confirmPayment.isPending}
            className={SECONDARY_BUTTON}
          >
            <RefreshCw className={`w-4 h-4 ${createPayment.isPending ? 'animate-spin' : ''}`} />
            <span>{createPayment.isPending ? 'Generating…' : 'Generate a new QR'}</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      key="membership-payment-form"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_4px_30px_rgba(224,218,206,0.15)] text-left"
      id="membership-right-payment-details-card"
    >
      <h2 className="text-[#1A1A1A] text-[22px] sm:text-[31px] font-normal tracking-tight">Payment</h2>
      <p className="text-neutral-600 text-[13.5px] mt-2.5 mb-8 leading-relaxed font-light">
        Pay securely with Fonepay. Your membership is activated once you confirm the payment.
      </p>
      {body}
    </motion.div>
  );
}

function StatusLine({ children, spinning }: { children: React.ReactNode; spinning?: boolean }) {
  return (
    <p className="text-[13.5px] text-neutral-700 flex items-center gap-2" role="status">
      {spinning && <Clock className="w-4 h-4 animate-spin shrink-0 text-[#01652f]" />}
      <span>{children}</span>
    </p>
  );
}

function ErrorLine({ message }: { message: string }) {
  return (
    <p className="text-[13px] text-red-700 font-medium flex items-start gap-1.5" role="alert">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{message}</span>
    </p>
  );
}
