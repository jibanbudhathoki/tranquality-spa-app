'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { SPA_OUTLETS } from '@/data/spa.data';
import { motion } from 'motion/react';
import BookingServiceCard from '@/components/booking/ServiceCard';

interface ServiceCardData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice60: number;
  basePrice90: number;
  basePrice120: number;
}

interface CatalogViewProps {
  activeLocation: string;
  setActiveLocation: (val: string) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeCategory: string;
  setActiveCategory: (val: string) => void;
  filterCategories: string[];
  filteredServices: ServiceCardData[];
  selectedDurations: Record<string, 60 | 90 | 120>;
  handleDurationChange: (serviceId: string, dur: 60 | 90 | 120) => void;
  handleOpenBookingModal: (service: ServiceCardData, dur: number) => void;
}

export default function CatalogView({
  activeLocation,
  setActiveLocation,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  filterCategories,
  filteredServices,
  selectedDurations,
  handleDurationChange,
  handleOpenBookingModal,
}: CatalogViewProps) {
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
          <h2 className="text-neutral-800 font-sans font-semibold text-[21px] sm:text-[23px] tracking-tight">
            Discover Our Services
          </h2>
          
          {/* High fidelity location drop selector */}
          <div className="relative shrink-0 select-none">
            <select 
              value={activeLocation}
              onChange={(e) => setActiveLocation(e.target.value)}
              className="appearance-none bg-white text-neutral-800 text-[13px] font-semibold tracking-wide border border-[#DDD7CD] rounded-full pl-9 pr-11 py-2.5 shadow-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#01652f]/45 focus:border-[#01652f] transition-all min-w-[210px]"
            >
              {SPA_OUTLETS.map(outlet => (
                <option key={outlet.id} value={outlet.id}>
                  Kathmandu - {outlet.id === 'soaltee' ? 'soaltee' : outlet.id}
                </option>
              ))}
            </select>
            {/* Location Pin Icon */}
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-amber-500 fill-amber-500/20" />
            </div>
            {/* Caret chevron */}
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
          </div>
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

      {/* Dynamic Categories selection list */}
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

      {/* Category head label */}
      <div className="mb-6 text-left">
        <span className="text-xs uppercase font-bold tracking-widest text-amber-500 block mb-1">Sanctuary Treatments</span>
        <h3 className="text-xl sm:text-2xl font-bold font-sans text-neutral-900 tracking-tight">
          {activeCategory === 'All' ? 'Our Complete Collection' : activeCategory}
        </h3>
      </div>

      {/* High-Fidelity Interactive Grid of Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {filteredServices.length > 0 ? (
          filteredServices.map((service) => {
            const selectedDur = selectedDurations[service.id] || 90;
            return (
              <BookingServiceCard
                key={service.id}
                service={service}
                selectedDur={selectedDur}
                handleDurationChange={handleDurationChange}
                handleOpenBookingModal={handleOpenBookingModal}
              />
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 text-center py-14 bg-white/75 rounded-2xl border border-[#E9E4D9] p-8">
            <p className="text-neutral-400 font-medium text-sm">No treatments matched your search phrase.</p>
            <Button variant="unstyled" size="auto"
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-3 text-xs text-[#01652f] font-bold underline cursor-pointer"
            >
              Clear Search Filter
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
