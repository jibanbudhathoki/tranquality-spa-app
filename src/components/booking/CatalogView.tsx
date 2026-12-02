'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { Loader2, Search } from 'lucide-react';
import LocationPill from '@/components/common/LocationPill';
import { motion } from 'motion/react';
import BookingServiceCard, { ServiceCardSkeleton } from '@/components/booking/ServiceCard';
import { Service, ServiceOption } from '@/types/service.types';

// Cards rendered per "Show more" step (a branch can list ~180 services)
const PAGE_SIZE = 24;

interface CatalogViewProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeCategory: string;
  setActiveCategory: (val: string) => void;
  filterCategories: string[];
  filteredServices: Service[];
  branchName?: string; // the branch whose services are listed
  hasServices: boolean; // the branch offers at least one service (before the search filter)
  isLoading: boolean; // loading the selected branch's services
  isError: boolean;
  selectedOptionIds: Record<string, number>;
  handleOptionChange: (serviceId: string, optionId: number) => void;
  handleOpenBookingModal: (service: Service, option: ServiceOption) => void;
}

export default function CatalogView({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  filterCategories,
  filteredServices,
  branchName,
  hasServices,
  isLoading,
  isError,
  selectedOptionIds,
  handleOptionChange,
  handleOpenBookingModal,
}: CatalogViewProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  // Back to the first page when the search, category or branch changes
  const listKey = `${branchName ?? ''}|${activeCategory}|${searchQuery}`;
  const [pagedListKey, setPagedListKey] = useState(listKey);
  if (pagedListKey !== listKey) {
    setPagedListKey(listKey);
    setVisibleCount(PAGE_SIZE);
  }
  const visibleServices = filteredServices.slice(0, visibleCount);
  const remaining = filteredServices.length - visibleServices.length;

  return (
    <motion.div
      key="catalog-view"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Discover Our Services Widget Box */}
      <div className="bg-[#FEFDFB]/95 backdrop-blur-md rounded-[24px] border border-[#ECE5DB] p-6 sm:p-7 shadow-[0_12px_45px_rgba(224,218,206,0.38)] w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-neutral-800 font-sans font-semibold text-[18px] sm:text-[23px] tracking-tight">
            Discover Our Services
          </h2>
          
          <LocationPill isLoading={isLoading} />
        </div>

        {/* Styled Search input box */}
        <div className="mt-5 relative">
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F5F2EB]/55 hover:bg-white focus:bg-white border border-[#E2DCD2] focus:border-[#01652f]/40 focus:ring-1 focus:ring-[#01652f] rounded-xl pl-5 pr-11 py-3 text-[13px] text-neutral-800 placeholder-neutral-400 shadow-inner focus:outline-none transition-all h-11"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
            <Search className="w-4 h-4 text-neutral-800" />
          </div>
        </div>
      </div>

      {/* Category chips hidden for now: the API has no service categories yet, so every chip showed everything.
      <div className="flex flex-wrap items-center gap-2.5 my-8 select-none">
        {filterCategories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <Button variant="unstyled" size="auto"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-[18px] py-2 rounded-full text-[13px] font-medium tracking-tight whitespace-nowrap shadow-sm cursor-pointer transition-all ${
                isActive
                  ? 'bg-white border border-neutral-800 text-neutral-900 font-bold'
                  : 'bg-white/80 hover:bg-white border border-[#E0D9CD] text-[#555a55]'
              }`}
            >
              {cat}
            </Button>
          );
        })}
      </div>
      */}

      {/* Category head label (mt-8 keeps the gap the hidden category chips used to give) */}
      <div className="mt-8 mb-6 text-left">
        <span className="text-xs uppercase font-bold tracking-widest text-amber-500 block mb-1">Sanctuary Treatments</span>
        <h3 className="text-[18px] sm:text-2xl font-bold font-sans text-neutral-900 tracking-tight">
          {activeCategory === 'All' ? 'Our Complete Collection' : activeCategory}
        </h3>
        {branchName && (
          <p className="mt-1 text-[13px] text-neutral-500 flex items-center gap-1.5" aria-live="polite">
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#01652f]" />
                Loading treatments at {branchName}...
              </>
            ) : (
              <>Treatments offered at {branchName}</>
            )}
          </p>
        )}
      </div>

      {/* High-Fidelity Interactive Grid of Service Cards */}
      <div
        aria-busy={isLoading}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2"
      >
        {isLoading ? (
          Array.from({ length: 6 }, (_, i) => <ServiceCardSkeleton key={i} />)
        ) : filteredServices.length > 0 ? (
          visibleServices.map((service) => {
            const selectedOption =
              service.options.find(o => o.id === selectedOptionIds[service.id]) ?? service.options[0];
            return (
              <BookingServiceCard
                key={service.id}
                service={service}
                selectedOption={selectedOption}
                handleOptionChange={handleOptionChange}
                handleOpenBookingModal={handleOpenBookingModal}
              />
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 text-center py-8 sm:py-14 bg-white/75 rounded-2xl border border-[#E9E4D9] p-8">
            {isError ? (
              <p className="text-neutral-400 font-medium text-sm">Could not load services. Please try again.</p>
            ) : !hasServices ? (
              <p className="text-neutral-400 font-medium text-sm">
                {branchName ? `No services are available at ${branchName} yet.` : 'No services are available yet.'}{' '}
                Try another branch.
              </p>
            ) : (
              <>
                <p className="text-neutral-400 font-medium text-sm">No treatments matched your search phrase.</p>
                <Button variant="unstyled" size="auto"
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  className="mt-3 text-xs text-[#01652f] font-bold underline cursor-pointer"
                >
                  Clear Search Filter
                </Button>
              </>
            )}
          </div>
        )}
      </div>

      {!isLoading && remaining > 0 && (
        <div className="flex flex-col items-center gap-2 pt-4">
          <Button variant="unstyled" size="auto"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className="bg-white hover:bg-[#F5F2EB] border border-[#E0D9CD] text-[#01652f] text-[14px] font-semibold px-6 py-3 rounded-xl shadow-sm transition cursor-pointer"
          >
            Show more treatments
          </Button>
          <p className="text-[12px] text-neutral-500">
            Showing {visibleServices.length} of {filteredServices.length}
          </p>
        </div>
      )}
    </motion.div>
  );
}
