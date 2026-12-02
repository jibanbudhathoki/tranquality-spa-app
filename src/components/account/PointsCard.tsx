'use client';

import React from 'react';
import { format, parseISO } from 'date-fns';
import { Coins, History, TrendingDown, TrendingUp } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { usePoints } from '@/hooks/use-my-bookings';
import { getApiErrorMessage } from '@/api/client';
import { cn } from '@/lib/utils';
import { PointsEntry } from '@/types/points.types';

const formatPoints = (points: number) => points.toLocaleString('en-IN', { maximumFractionDigits: 2 });

function LedgerRow({ entry }: { entry: PointsEntry }) {
  const earned = entry.points >= 0;
  const Icon = earned ? TrendingUp : TrendingDown;
  return (
    <li className="flex items-center gap-2.5 py-2.5">
      <span
        className={cn(
          'size-7 shrink-0 rounded-full flex items-center justify-center',
          earned ? 'bg-[#01652f]/8 text-[#01652f]' : 'bg-red-50 text-red-600',
        )}
      >
        <Icon className="w-3.5 h-3.5" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-[12.5px] font-medium text-neutral-800 truncate">
          {entry.description ?? (earned ? 'Points earned' : 'Points redeemed')}
        </p>
        <p className="text-[11px] text-neutral-500 truncate">
          {[entry.date && format(parseISO(entry.date), 'd MMM yyyy'), entry.division].filter(Boolean).join(' · ')}
        </p>
      </div>
      <span className={cn('text-[12.5px] font-bold whitespace-nowrap', earned ? 'text-[#01652f]' : 'text-red-600')}>
        {earned ? '+' : '−'}
        {formatPoints(Math.abs(entry.points))}
      </span>
    </li>
  );
}

// The full points history in a dialog
function LedgerDialog({ total, ledger }: { total: number; ledger: PointsEntry[] }) {
  return (
    <Dialog>
      <DialogTrigger className="mt-3 w-full flex items-center justify-center gap-2 h-[42px] rounded-[14px] border border-[#01652f]/25 text-[#01652f] text-[13px] font-semibold hover:bg-[#01652f]/5 transition cursor-pointer">
        <History className="w-4 h-4" />
        View Points History
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px] p-0 gap-0 rounded-[24px] bg-white overflow-hidden font-sans">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[#F1EBE0] text-left">
          <DialogTitle className="text-[18px] sm:text-[20px] font-normal text-[#1A1A1A]">Points History</DialogTitle>
          <DialogDescription className="text-[13px] text-[#556259]">
            {formatPoints(total)} points available
          </DialogDescription>
        </DialogHeader>
        {ledger.length === 0 ? (
          <p className="px-6 py-6 sm:py-10 text-center text-[13px] text-neutral-500">No points activity yet.</p>
        ) : (
          <ul className="px-6 py-2 max-h-[60vh] overflow-y-auto divide-y divide-[#F1EBE0]">
            {ledger.map((entry, index) => (
              <LedgerRow key={`${entry.date}-${index}`} entry={entry} />
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Loyalty points balance for the profile sidebar, with the history behind a button (IMS Points API)
export default function PointsCard() {
  const { data, isPending, error } = usePoints(true);

  return (
    <section className="w-full text-left" aria-labelledby="points-heading">
      <div className="rounded-[18px] bg-gradient-to-br from-[#01652f] to-[#013f1e] text-white px-5 py-4">
        <p id="points-heading" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/75">
          <Coins className="w-3.5 h-3.5" />
          Loyalty Points
        </p>
        <p className="mt-1.5 text-[22px] sm:text-[28px] font-semibold leading-none">
          {isPending ? '…' : data ? formatPoints(data.total) : '—'}
        </p>
      </div>

      {error ? (
        <p className="mt-3 text-[12px] text-red-600">
          {getApiErrorMessage(error, 'Could not load your points. Please try again.')}
        </p>
      ) : (
        data && (
          <>
            {data.balances.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {data.balances.map((balance, index) => (
                  <span
                    key={`${balance.division}-${index}`}
                    className="px-2.5 py-1 rounded-full bg-[#F5F2EB] text-[11px] text-neutral-700"
                  >
                    {balance.division ?? 'Points'}: <strong className="text-neutral-900">{formatPoints(balance.points)}</strong>
                  </span>
                ))}
              </div>
            )}

            <LedgerDialog total={data.total} ledger={data.ledger} />
          </>
        )
      )}
    </section>
  );
}
