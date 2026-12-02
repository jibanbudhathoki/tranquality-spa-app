'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, LogIn, Pencil, QrCode, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GiftCardPayment } from '@/types/gift-card.types';

const PRIMARY_BUTTON =
  'w-full bg-[#01652f] hover:bg-[#014e24] disabled:opacity-60 text-white text-sm font-semibold tracking-wide h-12 rounded-xl transition duration-200 cursor-pointer shadow-md active:scale-[0.98] inline-flex items-center justify-center gap-2';
const SECONDARY_BUTTON =
  'flex-1 border border-[#01652f] text-[#01652f] hover:bg-[#01652f]/5 disabled:opacity-60 text-[13.5px] font-medium h-11 px-4 rounded-xl transition cursor-pointer inline-flex items-center justify-center gap-2';

const formatRupees = (amount: number) => `Rs ${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

function useSecondsLeft(expiresAt: string | undefined) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [expiresAt]);
  return expiresAt ? Math.max(0, Math.round((Date.parse(expiresAt) - now) / 1000)) : 0;
}

const formatCountdown = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export function ErrorLine({ message }: { message: string }) {
  return (
    <p className="text-[13px] text-red-700 font-medium flex items-start gap-1.5" role="alert">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{message}</span>
    </p>
  );
}

interface GiftCardPaymentPanelProps {
  isLoggedIn: boolean;
  cardAmount: number; // what the buyer typed, before a payment exists
  payment: GiftCardPayment | null;
  isCreating: boolean;
  isConfirming: boolean;
  error?: string;
  onPay: () => void; // checks the form and creates the QR (or sends a logged-out buyer to log in)
  onConfirm: () => void;
  onChangeDetails: () => void;
}

// Fonepay checkout for a gift card: a QR to scan, then "Confirm payment" creates the gift card in IMS
export default function GiftCardPaymentPanel({
  isLoggedIn,
  cardAmount,
  payment,
  isCreating,
  isConfirming,
  error,
  onPay,
  onConfirm,
  onChangeDetails,
}: GiftCardPaymentPanelProps) {
  const secondsLeft = useSecondsLeft(payment?.expiresAt);

  if (!payment) {
    return (
      <div className="space-y-4">
        {cardAmount > 0 && (
          <div className="rounded-xl border border-[#E3DCD2] bg-[#FBF9F5] px-4 py-3 text-[13.5px] space-y-1.5">
            <div className="flex justify-between gap-4">
              <span className="text-neutral-600">Gift card value</span>
              <span className="font-semibold text-[#01652f]">{formatRupees(cardAmount)}</span>
            </div>
          </div>
        )}
        {error && <ErrorLine message={error} />}
        <Button variant="unstyled" size="auto" type="button" onClick={onPay} disabled={isCreating} className={PRIMARY_BUTTON}>
          {!isLoggedIn ? (
            <LogIn className="w-4 h-4" />
          ) : isCreating ? (
            <Clock className="w-4 h-4 animate-spin" />
          ) : (
            <QrCode className="w-4 h-4" />
          )}
          {!isLoggedIn ? 'Log in to Buy' : isCreating ? 'Generating QR…' : 'Pay with Fonepay'}
        </Button>
      </div>
    );
  }

  const isExpired = secondsLeft === 0;
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E3DCD2] bg-white p-4 flex flex-col items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- data URL, nothing for next/image to optimise */}
        <img
          src={payment.qrImage}
          alt={`Fonepay QR code for ${formatRupees(payment.amount)}`}
          className={`w-52 h-52 sm:w-60 sm:h-60 ${isExpired ? 'opacity-25' : ''}`}
        />
        <p className="text-[15px] font-semibold text-[#01652f]">{formatRupees(payment.amount)}</p>
        {payment.amount !== payment.cardAmount && (
          <p className="text-[12px] text-neutral-500">
            Test payment · gift card value {formatRupees(payment.cardAmount)}
          </p>
        )}
      </div>

      {isExpired ? (
        <ErrorLine message="This QR code has expired. If you already paid, click Confirm payment. Otherwise, generate a new QR." />
      ) : (
        <p className="text-[13px] text-neutral-700" role="status">
          Scan with your banking or wallet app and pay. Then click <strong>Confirm payment</strong>. QR valid for{' '}
          {formatCountdown(secondsLeft)}.
        </p>
      )}

      {error && <ErrorLine message={error} />}

      <Button variant="unstyled" size="auto" type="button" onClick={onConfirm} disabled={isConfirming} className={PRIMARY_BUTTON}>
        {isConfirming ? <Clock className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
        {isConfirming ? 'Checking payment…' : 'Confirm payment'}
      </Button>
      <div className="flex gap-2.5">
        <Button variant="unstyled" size="auto" type="button" onClick={onPay} disabled={isCreating || isConfirming} className={SECONDARY_BUTTON}>
          <RefreshCw className={`w-4 h-4 ${isCreating ? 'animate-spin' : ''}`} />
          {isCreating ? 'Generating…' : 'New QR'}
        </Button>
        <Button variant="unstyled" size="auto" type="button" onClick={onChangeDetails} disabled={isConfirming} className={SECONDARY_BUTTON}>
          <Pencil className="w-4 h-4" />
          Change details
        </Button>
      </div>
    </div>
  );
}
