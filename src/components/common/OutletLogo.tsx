import React from 'react';
import Image from 'next/image';
import SpaIcon from '@/components/common/SpaIcon';
import { cn } from '@/lib/utils';
import { Outlet } from '@/types/outlet.types';

const SIZES = {
  xs: { box: 'size-7 rounded-full', icon: 'w-3.5 h-3.5', px: '28px' },
  sm: { box: 'size-[52px] rounded-xl', icon: 'w-6 h-6', px: '52px' },
  md: { box: 'size-12 rounded-lg', icon: 'w-5 h-5', px: '48px' },
  lg: { box: 'size-[68px] rounded-2xl', icon: 'w-8 h-8', px: '68px' },
} as const;

// Outlet image (a co-branded logo on white, from the outlets API), or the pagoda mark when there is none
export default function OutletLogo({
  outlet,
  size,
  className,
}: {
  outlet: Pick<Outlet, 'imageUrl'>;
  size: keyof typeof SIZES;
  className?: string;
}) {
  const { box, icon, px } = SIZES[size];
  if (outlet.imageUrl) {
    return (
      <span className={cn(box, 'relative block shrink-0 overflow-hidden bg-white border border-[#ECE5DB]', className)}>
        <Image src={outlet.imageUrl} alt="" fill sizes={px} className="object-contain p-0.5" />
      </span>
    );
  }
  return (
    <span
      className={cn(
        box,
        'shrink-0 flex items-center justify-center bg-gradient-to-br from-[#EEF3EF] to-[#DDE8E0] border border-[#D5E2D9]',
        className,
      )}
      aria-hidden="true"
    >
      <SpaIcon className={cn(icon, 'text-[#01652F]')} />
    </span>
  );
}
