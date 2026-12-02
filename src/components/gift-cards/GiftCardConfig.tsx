import React from 'react';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/textarea';
import RequiredMark from '@/components/ui/RequiredMark';
import { GIFT_CARD_MIN_AMOUNT, OCCASIONS, Occasion } from '@/data/gift-card.data';

interface GiftCardConfigProps {
  amount: string;
  setAmount: (value: string) => void;
  occasion: Occasion;
  setOccasion: (value: Occasion) => void;
  recipientName: string;
  setRecipientName: (value: string) => void;
  recipientEmail: string;
  setRecipientEmail: (value: string) => void;
  recipientPhone: string;
  setRecipientPhone: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
  errors: Record<string, string>;
  locked?: boolean; // while a payment QR is open, so the card can't change after it's paid for
}

const INPUT_CLASS =
  'w-full bg-white rounded-xl px-4 py-3 text-[16px] sm:text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12 border';

function FieldError({ message }: { message?: string }) {
  return message ? <p className="text-xs text-red-600 font-medium">{message}</p> : null;
}

export default function GiftCardConfig({
  amount,
  setAmount,
  occasion,
  setOccasion,
  recipientName,
  setRecipientName,
  recipientEmail,
  setRecipientEmail,
  recipientPhone,
  setRecipientPhone,
  message,
  setMessage,
  errors,
  locked = false,
}: GiftCardConfigProps) {
  const border = (key: string) => (errors[key] ? 'border-red-400' : 'border-[#DDD7CD]');

  return (
    <div
      className="bg-white rounded-[24px] border border-[#E3DCD2] p-5 sm:p-10 shadow-[0_8px_30px_rgba(224,218,206,0.2)] text-left"
      id="giftcard-left-config-card"
    >
      <div className="mb-6">
        <h1 className="text-[#1A1A1A] text-[24px] sm:text-[32px] font-normal tracking-tight leading-tight">Gift Cards</h1>
        <p className="text-[#666666] text-[13.5px] mt-1 font-light">Choose the perfect gift for your loved ones</p>
      </div>

      <fieldset disabled={locked} className="space-y-6 disabled:opacity-60">
        {/* Amount: any whole rupee amount from the minimum up */}
        <div className="space-y-1.5">
          <label htmlFor="giftcard-amount" className="text-[13px] font-medium text-neutral-700 block">
            Gift Amount<RequiredMark />
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-neutral-500 pointer-events-none">
              Rs
            </span>
            <input
              id="giftcard-amount"
              aria-required="true"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="e.g. 5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ''))}
              aria-invalid={Boolean(errors.amount) || undefined}
              aria-describedby="giftcard-amount-hint"
              className={`${INPUT_CLASS} pl-11 ${border('amount')}`}
            />
          </div>
          {errors.amount ? (
            <FieldError message={errors.amount} />
          ) : (
            <p id="giftcard-amount-hint" className="text-[12px] text-neutral-500">
              Minimum Rs {GIFT_CARD_MIN_AMOUNT.toLocaleString('en-IN')}
            </p>
          )}
        </div>

        {/* Occasion: changes the card design */}
        <div className="space-y-2">
          <span className="text-[13px] font-medium text-neutral-700 block">
            Occasion<RequiredMark />
          </span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-1" role="radiogroup" aria-label="Occasion">
            {OCCASIONS.map((occ) => {
              const isSelected = occasion === occ;
              return (
                <Button
                  variant="unstyled"
                  size="auto"
                  key={occ}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setOccasion(occ)}
                  className="flex items-center justify-start gap-3 text-left group select-none cursor-pointer"
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                      isSelected ? 'border-[#01652f] bg-transparent' : 'border-neutral-300 bg-white group-hover:border-neutral-400'
                    }`}
                  >
                    {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#01652f]" />}
                  </div>
                  <span
                    className={`text-[13.5px] transition-colors leading-none font-sans ${
                      isSelected ? 'text-[#01652f] font-medium' : 'text-neutral-700 font-light'
                    }`}
                  >
                    {occ}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-100 space-y-4">
          <h3 className="text-neutral-900 font-semibold text-[16px] sm:text-lg">Recipient Details</h3>

          <div className="space-y-1.5">
            <label htmlFor="giftcard-recipient-name" className="text-[13px] font-medium text-neutral-700 block">
              Recipient Name<RequiredMark />
            </label>
            <input
              id="giftcard-recipient-name"
              aria-required="true"
              type="text"
              autoComplete="off"
              placeholder="Enter Recipient Name"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              aria-invalid={Boolean(errors.recipientName) || undefined}
              className={`${INPUT_CLASS} ${border('recipientName')}`}
            />
            <FieldError message={errors.recipientName} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="giftcard-recipient-email" className="text-[13px] font-medium text-neutral-700 block">
              Recipient Email<RequiredMark />
            </label>
            <input
              id="giftcard-recipient-email"
              aria-required="true"
              type="email"
              autoComplete="off"
              placeholder="Enter Recipient Email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              aria-invalid={Boolean(errors.recipientEmail) || undefined}
              className={`${INPUT_CLASS} ${border('recipientEmail')}`}
            />
            <FieldError message={errors.recipientEmail} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="giftcard-recipient-phone" className="text-[13px] font-medium text-neutral-700 block">
              Recipient Phone<RequiredMark />
            </label>
            <input
              id="giftcard-recipient-phone"
              aria-required="true"
              type="tel"
              inputMode="numeric"
              autoComplete="off"
              placeholder="10-digit mobile number"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
              aria-invalid={Boolean(errors.recipientMobile) || undefined}
              className={`${INPUT_CLASS} ${border('recipientMobile')}`}
            />
            <FieldError message={errors.recipientMobile} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="giftcard-message" className="text-[13px] font-medium text-neutral-700 block">
              Message<RequiredMark />
            </label>
            <Textarea
              id="giftcard-message"
              aria-required="true"
              rows={4}
              maxLength={500}
              placeholder="Write a personal message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={Boolean(errors.message) || undefined}
              className={`w-full bg-white rounded-xl px-4 py-3 text-[16px] sm:text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm resize-none border ${border('message')}`}
            />
            <div className="flex justify-between">
              <FieldError message={errors.message} />
              <span className="ml-auto text-[11.5px] text-neutral-400">{message.length}/500</span>
            </div>
          </div>
        </div>
      </fieldset>
    </div>
  );
}
