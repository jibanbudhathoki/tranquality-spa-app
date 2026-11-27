import React from 'react';
import { Button } from "@/components/ui/Button";
import { ChevronDown } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import RequiredMark from '@/components/ui/RequiredMark';

interface GiftCardConfigProps {
  selectedPreset: string;
  handlePresetChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  PRESET_VALUES: { label: string; value: string }[];
  errors: Record<string, string>;
  OCCASIONS: string[];
  selectedOccasion: number;
  setSelectedOccasion: (idx: number) => void;
  recipientName: string;
  setRecipientName: (val: string) => void;
  recipientEmail: string;
  setRecipientEmail: (val: string) => void;
  recipientPhone: string;
  setRecipientPhone: (val: string) => void;
  personalMessage: string;
  setPersonalMessage: (val: string) => void;
}

export default function GiftCardConfig({
  selectedPreset,
  handlePresetChange,
  PRESET_VALUES,
  errors,
  OCCASIONS,
  selectedOccasion,
  setSelectedOccasion,
  recipientName,
  setRecipientName,
  recipientEmail,
  setRecipientEmail,
  recipientPhone,
  setRecipientPhone,
  personalMessage,
  setPersonalMessage,
}: GiftCardConfigProps) {
  return (
    <div 
      className="bg-white rounded-[24px] border border-[#E3DCD2] p-8 sm:p-10 shadow-[0_8px_30px_rgba(224,218,206,0.2)] text-left"
      id="giftcard-left-config-card"
    >
      {/* Title Block */}
      <div className="mb-6">
        <h1 className="text-[#1A1A1A] text-[32px] font-normal tracking-tight leading-tight">
          Gift Cards
        </h1>
        <p className="text-[#666666] text-[13.5px] mt-1 font-light">
          Choose the perfect gift for your loved ones
        </p>
      </div>

      <div className="space-y-6">
        {/* Preset Value Select Fields */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-neutral-700 block">
            Choose from preset amounts below<RequiredMark />
          </label>
          <div className="relative">
            <select
              aria-required="true"
              value={selectedPreset}
              onChange={handlePresetChange}
              aria-invalid={Boolean(errors.amount) || undefined}
              className={`w-full bg-[#FFFFFF] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12 appearance-none cursor-pointer border ${errors.amount ? "border-red-400" : "border-[#DDD7CD]"}`}
            >
              {PRESET_VALUES.map((opt, i) => (
                <option key={i} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          {errors.amount && (
            <p className="text-xs text-red-600 font-medium">{errors.amount}</p>
          )}
        </div>

        {/* Grid block of Anniversary Radio selection */}
        <div className="space-y-2">
          <span className="text-[13px] font-medium text-neutral-700 block">
            Occasion
          </span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
            {OCCASIONS.map((occ, idx) => {
              const isSelected = selectedOccasion === idx;
              return (
                <Button variant="unstyled" size="auto"
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOccasion(idx)}
                  className="flex items-center justify-start gap-3 text-left group select-none cursor-pointer"
                >
                  {/* Radio box frame matching screenshot */}
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                    isSelected 
                      ? 'border-[#01652f] bg-transparent' 
                      : 'border-neutral-300 bg-white group-hover:border-neutral-400'
                  }`}>
                    {isSelected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#01652f]" />
                    )}
                  </div>
                  <span className={`text-[13.5px] transition-colors leading-none font-sans ${
                    isSelected ? 'text-[#01652f] font-medium' : 'text-neutral-700 font-light'
                  }`}>
                    {occ}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Recipient Details divider section */}
        <div className="pt-4 border-t border-neutral-100 space-y-4">
          <h3 className="text-neutral-900 font-semibold text-lg">
            Recipient Details
          </h3>

          {/* Recipient Name */}
          <div className="space-y-1.5" id="input-recipient-name">
            <label className="text-[13px] font-medium text-neutral-700 block">
              Recipient Name<RequiredMark />
            </label>
            <input
              aria-required="true"
              type="text"
              placeholder="Enter Recipient Name"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              aria-invalid={Boolean(errors.recipientName) || undefined}
              className={`w-full bg-[#FFFFFF] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12 border ${errors.recipientName ? "border-red-400" : "border-[#DDD7CD]"}`}
            />
            {errors.recipientName && (
              <p className="text-xs text-red-600 font-medium">{errors.recipientName}</p>
            )}
          </div>

          {/* Recipient Email */}
          <div className="space-y-1.5" id="input-recipient-email">
            <label className="text-[13px] font-medium text-neutral-700 block">
              Recipient Email<RequiredMark />
            </label>
            <input
              aria-required="true"
              type="email"
              placeholder="Enter Recipient Email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              aria-invalid={Boolean(errors.recipientEmail) || undefined}
              className={`w-full bg-[#FFFFFF] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12 border ${errors.recipientEmail ? "border-red-400" : "border-[#DDD7CD]"}`}
            />
            {errors.recipientEmail && (
              <p className="text-xs text-red-600 font-medium">{errors.recipientEmail}</p>
            )}
          </div>

          {/* Recipient Phone (Optional) */}
          <div className="space-y-1.5" id="input-recipient-phone">
            <label className="text-[13px] font-medium text-neutral-700 block">
              Recipient Phone (Optional)
            </label>
            <input
              type="tel"
              placeholder="Enter Recipient Phone"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
            />
          </div>

          {/* Optional greeting message for the recipient */}
          <div className="space-y-1.5" id="input-personal-message">
            <label className="text-[13px] font-medium text-neutral-700 block">
              Message (Optional)
            </label>
            <Textarea
              rows={4}
              placeholder="Write a personal message"
              value={personalMessage}
              onChange={(e) => setPersonalMessage(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
