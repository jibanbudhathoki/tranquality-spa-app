'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import RequiredMark from '@/components/ui/RequiredMark';

interface AuthFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: React.ReactNode;
  icon: LucideIcon;
  isRequired?: boolean; // shows a red * and sets aria-required (without the browser's own required popup)
}

// Labelled input with a leading icon, styled for the account cards
export default function AuthField({ id, label, icon: Icon, isRequired, ...inputProps }: AuthFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-[13.5px] font-medium text-neutral-700 block">
        {label}
        {isRequired && <RequiredMark />}
      </label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          id={id}
          aria-required={isRequired || undefined}
          {...inputProps}
          className="w-full pl-[50px] pr-4 bg-[#F4F6F8] border border-[#E2E8F0] rounded-[16px] text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:bg-white focus:ring-1 focus:ring-[#01652f]/45 transition h-[54px]"
        />
      </div>
    </div>
  );
}
