import React from 'react';
import { Separator } from '@/components/ui/separator';

export interface FilterGroup {
  key: string;
  label: string;
  options: { value: string; count: number }[];
}

interface CareerFiltersProps {
  groups: FilterGroup[];
  excluded: Record<string, string[]>; // unchecked values per group
  onToggle: (groupKey: string, value: string, checked: boolean) => void;
}

// Filters built from the live job data. Every option starts checked; unchecking hides those jobs.
export default function CareerFilters({ groups, excluded, onToggle }: CareerFiltersProps) {
  const visibleGroups = groups.filter((group) => group.options.length > 0);

  return (
    <div className="lg:col-span-4 space-y-4" id="sidebar-filters-container">
      <h3 className="text-[#1A1A1A] text-sm font-semibold tracking-wider uppercase mb-1">
        Filters
      </h3>

      <div className="bg-white border border-[#E3DCD2] rounded-[14px] p-6 space-y-5 shadow-[0_4px_20px_rgba(224,218,206,0.1)]">
        {visibleGroups.length === 0 && <p className="text-[13.5px] text-neutral-500">No filters available.</p>}

        {visibleGroups.map((group, index) => (
          <React.Fragment key={group.key}>
            {index > 0 && <Separator className="bg-[#EDE9E1]" />}
            <div className="space-y-3">
              <span className="text-[13px] font-bold text-neutral-800 tracking-wide uppercase block">
                {group.label}
              </span>
              <div className="space-y-2.5">
                {group.options.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={!excluded[group.key]?.includes(option.value)}
                      onChange={(e) => onToggle(group.key, option.value, e.target.checked)}
                      className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
                    />
                    <span>
                      {option.value} ({option.count})
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
