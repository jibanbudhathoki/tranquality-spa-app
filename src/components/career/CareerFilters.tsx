import React from 'react';
import { Separator } from '@/components/ui/separator';

interface CareerFiltersProps {
  jobTypeChecked: boolean;
  setJobTypeChecked: (checked: boolean) => void;
  hospitalityChecked: boolean;
  setHospitalityChecked: (checked: boolean) => void;
  retailChecked: boolean;
  setRetailChecked: (checked: boolean) => void;
  kathmanduChecked: boolean;
  setKathmanduChecked: (checked: boolean) => void;
  pokharaChecked: boolean;
  setPokharaChecked: (checked: boolean) => void;
  nepalChecked: boolean;
  setNepalChecked: (checked: boolean) => void;
}

export default function CareerFilters({
  jobTypeChecked,
  setJobTypeChecked,
  hospitalityChecked,
  setHospitalityChecked,
  retailChecked,
  setRetailChecked,
  kathmanduChecked,
  setKathmanduChecked,
  pokharaChecked,
  setPokharaChecked,
  nepalChecked,
  setNepalChecked
}: CareerFiltersProps) {
  return (
    <div className="lg:col-span-4 space-y-4" id="sidebar-filters-container">
      <h3 className="text-[#1A1A1A] text-sm font-semibold tracking-wider uppercase mb-1">
        Filters
      </h3>

      {/* Filter Outer Frame Box */}
      <div className="bg-white border border-[#E3DCD2] rounded-[14px] p-6 space-y-5 shadow-[0_4px_20px_rgba(224,218,206,0.1)]">
        
        {/* Job Type Section */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-neutral-800 tracking-wide uppercase block">
            Job Type
          </span>
          <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={jobTypeChecked}
              onChange={(e) => setJobTypeChecked(e.target.checked)}
              className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
            />
            <span>Full time ( 4 )</span>
          </label>
        </div>

        <Separator className="bg-[#EDE9E1]" />

        {/* Industry Section */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-neutral-800 tracking-wide uppercase block">
            Industry
          </span>
          <div className="space-y-2.5">
            <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hospitalityChecked}
                onChange={(e) => setHospitalityChecked(e.target.checked)}
                className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
              />
              <span>Hospitality (2)</span>
            </label>
            <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={retailChecked}
                onChange={(e) => setRetailChecked(e.target.checked)}
                className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
              />
              <span>Retail (2)</span>
            </label>
          </div>
        </div>

        <Separator className="bg-[#EDE9E1]" />

        {/* City Section */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-neutral-800 tracking-wide uppercase block">
            City
          </span>
          <div className="space-y-2.5">
            <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={kathmanduChecked}
                onChange={(e) => setKathmanduChecked(e.target.checked)}
                className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
              />
              <span>Kathmandu (2)</span>
            </label>
            <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={pokharaChecked}
                onChange={(e) => setPokharaChecked(e.target.checked)}
                className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
              />
              <span>Pokhara (2)</span>
            </label>
          </div>
        </div>

        <Separator className="bg-[#EDE9E1]" />

        {/* Country Section */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-neutral-800 tracking-wide uppercase block">
            Country
          </span>
          <label className="flex items-center gap-3.5 text-[14.5px] text-neutral-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={nepalChecked}
              onChange={(e) => setNepalChecked(e.target.checked)}
              className="w-4.5 h-4.5 border border-[#C2BCAE] rounded bg-white text-[#01652f] focus:ring-[#01652f]/30"
            />
            <span>Nepal (2)</span>
          </label>
        </div>

      </div>

    </div>
  );
}
