'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { format, parseISO } from 'date-fns';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GiftCardVisual } from '@/components/gift-cards/GiftCardPreview';
import { OCCASIONS, Occasion } from '@/data/gift-card.data';
import { GiftCardPurchaseResult } from '@/types/gift-card.types';

interface GiftCardSuccessViewProps {
  result: GiftCardPurchaseResult;
  message: string;
  senderName?: string;
  isToday: boolean;
  onBuyAnother: () => void;
}

// Shown once the payment is confirmed and IMS has created the gift card
export default function GiftCardSuccessView({ result, message, senderName, isToday, onBuyAnother }: GiftCardSuccessViewProps) {
  const occasion = (OCCASIONS as readonly string[]).includes(result.occasion) ? (result.occasion as Occasion) : OCCASIONS[0];
  const when = isToday ? 'today' : `on ${format(parseISO(result.sendOn), 'd MMMM yyyy')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-[560px] mx-auto bg-white rounded-[24px] border border-[#E3DCD2] p-5 sm:p-10 shadow-[0_8px_30px_rgba(224,218,206,0.2)] text-center"
      id="giftcard-success"
    >
      <span className="mx-auto size-14 rounded-full bg-[#01652f]/10 text-[#01652f] flex items-center justify-center">
        <CheckCircle2 className="w-7 h-7" />
      </span>
      <h1 className="mt-4 text-[22px] sm:text-[28px] font-normal tracking-tight text-[#1A1A1A]">Your gift card is on its way</h1>
      <p className="mt-2 text-[14px] text-neutral-600">
        We’ll send it to <strong className="text-neutral-900">{result.recipientName}</strong> ({result.recipientEmail}) {when}.
      </p>

      <div className="mt-6 text-left">
        <GiftCardVisual
          amount={String(result.amount)}
          occasion={occasion}
          recipientName={result.recipientName}
          message={message}
          senderName={senderName}
          deliveryLabel={isToday ? 'Sends today' : `Sends ${format(parseISO(result.sendOn), 'd MMM yyyy')}`}
        />
      </div>

      <p className="mt-4 text-[12.5px] text-neutral-500">Payment reference: {result.reference}</p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button
          variant="unstyled"
          size="auto"
          type="button"
          onClick={onBuyAnother}
          className="w-full sm:flex-1 h-12 rounded-xl bg-[#01652f] hover:bg-[#014e24] text-white text-[14px] font-semibold transition cursor-pointer"
        >
          Send another gift card
        </Button>
        <Link
          href="/"
          className="w-full sm:flex-1 h-12 shrink-0 rounded-xl border border-[#01652f] text-[#01652f] text-[14px] font-semibold inline-flex items-center justify-center hover:bg-[#01652f]/5 transition"
        >
          Back to home
        </Link>
      </div>
    </motion.div>
  );
}
