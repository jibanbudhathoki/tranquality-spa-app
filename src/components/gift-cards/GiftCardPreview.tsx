import React from 'react';
import { format, parseISO } from 'date-fns';
import type { LucideIcon } from 'lucide-react';
import { Cake, Crown, Flower2, Gem, Heart, Info, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import SpaIcon from '@/components/common/SpaIcon';
import { OCCASION_THEMES, Occasion } from '@/data/gift-card.data';

const OCCASION_ICONS: Record<Occasion, LucideIcon> = {
  Anniversary: Gem,
  Birthday: Cake,
  Valentine: Heart,
  Wedding: Sparkles,
  "Mother's Day": Flower2,
  "Father's Day": Crown,
};

export type SendMode = 'now' | 'later';

interface GiftCardPreviewProps {
  amount: string;
  occasion: Occasion;
  recipientName: string;
  message: string;
  senderName?: string;
  sendMode: SendMode;
  setSendMode: (mode: SendMode) => void;
  sendDate: string; // yyyy-MM-dd, used when sendMode is "later"
  setSendDate: (date: string) => void;
  minSendDate: string; // yyyy-MM-dd
  errors: Record<string, string>;
  locked: boolean; // while a payment QR is open
  actions: React.ReactNode; // the payment panel
}

// The card itself: its colours, icon and greeting follow the occasion; the rest follows the form
export function GiftCardVisual({
  amount,
  occasion,
  recipientName,
  message,
  senderName,
  deliveryLabel,
}: {
  amount: string;
  occasion: Occasion;
  recipientName: string;
  message: string;
  senderName?: string;
  deliveryLabel: string;
}) {
  const theme = OCCASION_THEMES[occasion];
  const Icon = OCCASION_ICONS[occasion];
  const value = Number(amount);

  return (
    <div
      className="relative w-full aspect-[1.6/1] rounded-2xl overflow-hidden shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] p-5 sm:p-6 flex flex-col justify-between select-none transition-[background] duration-500"
      style={{ background: theme.background, color: theme.text }}
      id="giftcard-visual"
      aria-label={`${theme.greeting} gift card preview`}
    >
      {/* Decoration */}
      <Icon className="absolute -right-6 -bottom-8 w-44 h-44 opacity-[0.12] pointer-events-none" strokeWidth={1.2} />
      <div className="absolute -top-16 -left-10 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />

      {/* Brand + label */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <SpaIcon className="w-5 h-5" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase">Tranquility Spa</span>
        </div>
        <span
          className="px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase border"
          style={{ borderColor: theme.accent, color: theme.accent }}
        >
          Gift Card
        </span>
      </div>

      {/* Greeting, recipient and message */}
      <div className="relative min-w-0">
        <p className="flex items-center gap-2 text-[18px] sm:text-[22px] font-semibold leading-tight">
          <Icon className="w-5 h-5 shrink-0" style={{ color: theme.accent }} />
          <span className="truncate">{theme.greeting}</span>
        </p>
        <p className="mt-1 text-[13px] sm:text-[14px] truncate" style={{ color: theme.muted }}>
          For <span className="font-semibold" style={{ color: theme.text }}>{recipientName.trim() || 'Recipient name'}</span>
        </p>
        {message.trim() && (
          <p className="mt-1.5 text-[12px] sm:text-[13px] italic line-clamp-2" style={{ color: theme.muted }}>
            &ldquo;{message.trim()}&rdquo;
          </p>
        )}
      </div>

      {/* Amount, sender and delivery date */}
      <div className="relative flex items-end justify-between gap-3">
        <p className="text-[26px] sm:text-[32px] font-bold leading-none tracking-tight" style={{ color: theme.accent }}>
          Rs {value > 0 ? value.toLocaleString('en-IN') : '—'}
        </p>
        <div className="text-right text-[11px] sm:text-[12px] leading-snug min-w-0" style={{ color: theme.muted }}>
          {senderName && <p className="truncate">From {senderName}</p>}
          <p>{deliveryLabel}</p>
        </div>
      </div>
    </div>
  );
}

function RadioOption({ checked, label, onClick }: { checked: boolean; label: string; onClick: () => void }) {
  return (
    <Button
      variant="unstyled"
      size="auto"
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onClick}
      className="flex items-center justify-start gap-3 select-none cursor-pointer"
    >
      <div
        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
          checked ? 'border-[#01652f]' : 'border-neutral-300 bg-white'
        }`}
      >
        {checked && <div className="w-2.5 h-2.5 rounded-full bg-[#01652f]" />}
      </div>
      <span className={`text-[13.5px] font-sans leading-none ${checked ? 'text-[#01652f] font-medium' : 'text-neutral-700 font-light'}`}>
        {label}
      </span>
    </Button>
  );
}

export default function GiftCardPreview({
  amount,
  occasion,
  recipientName,
  message,
  senderName,
  sendMode,
  setSendMode,
  sendDate,
  setSendDate,
  minSendDate,
  errors,
  locked,
  actions,
}: GiftCardPreviewProps) {
  const deliveryLabel =
    sendMode === 'now' ? 'Sends today' : sendDate ? `Sends ${format(parseISO(sendDate), 'd MMM yyyy')}` : 'Choose a date';

  return (
    <div
      className="bg-white rounded-[24px] border border-[#E3DCD2] p-5 sm:p-10 shadow-[0_8px_30px_rgba(224,218,206,0.2)] text-left flex flex-col justify-between space-y-6 lg:sticky lg:top-28"
      id="giftcard-right-preview-card"
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <span className="text-[13.5px] font-medium text-neutral-700 block">Your gift card</span>
          <GiftCardVisual
            amount={amount}
            occasion={occasion}
            recipientName={recipientName}
            message={message}
            senderName={senderName}
            deliveryLabel={deliveryLabel}
          />
        </div>

        <fieldset disabled={locked} className="space-y-2 disabled:opacity-60">
          <span className="text-[13.5px] font-semibold text-neutral-700 block">
            Delivery Date<span aria-hidden="true" className="ml-0.5 text-red-500">*</span>
          </span>
          <div className="flex flex-col gap-2.5 pt-1" role="radiogroup" aria-label="Delivery date">
            <RadioOption checked={sendMode === 'now'} label="Send today" onClick={() => setSendMode('now')} />
            <RadioOption checked={sendMode === 'later'} label="Send on a later date" onClick={() => setSendMode('later')} />
          </div>
          {sendMode === 'later' && (
            <div className="pt-1.5 space-y-1.5">
              <label htmlFor="giftcard-send-date" className="sr-only">
                Delivery date
              </label>
              <input
                id="giftcard-send-date"
                type="date"
                min={minSendDate}
                value={sendDate}
                onChange={(e) => setSendDate(e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.sendOn) || undefined}
                className={`w-full sm:max-w-[260px] bg-white rounded-xl px-4 py-3 text-[16px] sm:text-[13.5px] text-neutral-800 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12 border ${
                  errors.sendOn ? 'border-red-400' : 'border-[#DDD7CD]'
                }`}
              />
              {errors.sendOn && <p className="text-xs text-red-600 font-medium">{errors.sendOn}</p>}
            </div>
          )}
        </fieldset>
      </div>

      <div className="space-y-4 pt-2">
        {actions}

        <div className="flex items-start gap-2.5 text-[12.5px] text-neutral-600 font-light leading-relaxed px-1">
          <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
          <span>This gift card can be redeemed for any spa service or product</span>
        </div>
      </div>
    </div>
  );
}
