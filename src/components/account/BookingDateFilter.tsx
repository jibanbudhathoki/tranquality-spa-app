'use client';

import React, { useState } from 'react';
import { addDays, endOfDay, endOfMonth, format, isSameDay, isWithinInterval, parseISO, startOfDay } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { CalendarRange, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type DatePreset = 'all' | 'today' | 'week' | 'month' | 'custom';

export interface DateFilter {
  preset: DatePreset;
  range?: DateRange; // only for 'custom'
}

export const ALL_DATES: DateFilter = { preset: 'all' };

const PRESETS: { value: Exclude<DatePreset, 'custom'>; label: string }[] = [
  { value: 'all', label: 'All dates' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Next 7 days' },
  { value: 'month', label: 'This month' },
];

// The filter as a day interval, or null for "all dates"
function toInterval(filter: DateFilter): { start: Date; end: Date } | null {
  const today = startOfDay(new Date());
  switch (filter.preset) {
    case 'today':
      return { start: today, end: endOfDay(today) };
    case 'week':
      return { start: today, end: endOfDay(addDays(today, 6)) };
    case 'month':
      return { start: today, end: endOfMonth(today) };
    case 'custom': {
      const from = filter.range?.from;
      if (!from) return null;
      return { start: startOfDay(from), end: endOfDay(filter.range?.to ?? from) };
    }
    default:
      return null;
  }
}

// Filters by a yyyy-MM-dd date. Done in the browser because the API has no date filter.
export function matchesDateFilter(date: string | undefined, filter: DateFilter): boolean {
  const interval = toInterval(filter);
  if (!interval) return true;
  return Boolean(date) && isWithinInterval(parseISO(date!), interval);
}

export function isFiltering(filter: DateFilter): boolean {
  return toInterval(filter) !== null;
}

function customLabel(range: DateRange | undefined): string {
  if (!range?.from) return 'Pick dates';
  if (!range.to || isSameDay(range.from, range.to)) return format(range.from, 'd MMM yyyy');
  return `${format(range.from, 'd MMM')} – ${format(range.to, 'd MMM yyyy')}`;
}

const CHIP_CLASS =
  'h-9 px-4 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition cursor-pointer select-none border inline-flex items-center gap-1.5';
const chipState = (active: boolean) =>
  active
    ? 'bg-[#01652f] text-white border-[#01652f] shadow-sm'
    : 'bg-white text-neutral-700 border-[#DDD7CD] hover:bg-neutral-50';

export default function BookingDateFilter({ value, onChange }: { value: DateFilter; onChange: (filter: DateFilter) => void }) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const isCustom = value.preset === 'custom' && Boolean(value.range?.from);

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by date">
      {PRESETS.map((preset) => (
        <Button
          key={preset.value}
          variant="unstyled"
          size="auto"
          aria-pressed={value.preset === preset.value}
          onClick={() => onChange({ preset: preset.value })}
          className={cn(CHIP_CLASS, chipState(value.preset === preset.value))}
        >
          {preset.label}
        </Button>
      ))}

      <Popover open={isPickerOpen} onOpenChange={setIsPickerOpen}>
        <PopoverTrigger className={cn(CHIP_CLASS, chipState(isCustom))} aria-pressed={isCustom}>
          <CalendarRange className="size-3.5" />
          {isCustom ? customLabel(value.range) : 'Custom range'}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-2">
          <Calendar
            mode="range"
            numberOfMonths={1}
            defaultMonth={value.range?.from ?? new Date()}
            selected={value.preset === 'custom' ? value.range : undefined}
            onSelect={(range) => onChange(range?.from ? { preset: 'custom', range } : ALL_DATES)}
            className="[--cell-size:--spacing(9)]"
          />
          <div className="flex items-center justify-between gap-2 px-1 pb-1">
            <span className="text-[12px] text-neutral-500">{customLabel(value.preset === 'custom' ? value.range : undefined)}</span>
            <Button
              variant="unstyled"
              size="auto"
              onClick={() => setIsPickerOpen(false)}
              className="h-8 px-3 rounded-[10px] bg-[#01652f] hover:bg-[#014e24] text-white text-[12px] font-semibold cursor-pointer"
            >
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {isCustom && (
        <Button
          variant="unstyled"
          size="auto"
          onClick={() => onChange(ALL_DATES)}
          aria-label="Clear date filter"
          className="size-9 rounded-full border border-[#DDD7CD] bg-white text-neutral-500 hover:bg-neutral-50 inline-flex items-center justify-center cursor-pointer"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
