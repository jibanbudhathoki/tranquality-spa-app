import React from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Career } from '@/types/cms.types';
import { formatPublishedDate } from '@/lib/utils';

interface CareerOpeningsProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  locationQuery: string;
  setLocationQuery: (query: string) => void;
  handleSearchSubmit: (e: React.FormEvent) => void;
  filteredJobs: Career[];
}

export default function CareerOpenings({
  searchQuery,
  setSearchQuery,
  locationQuery,
  setLocationQuery,
  handleSearchSubmit,
  filteredJobs
}: CareerOpeningsProps) {
  const router = useRouter();

  return (
    <div className="lg:col-span-8 space-y-6" id="main-openings-grid">
      
      {/* Title Block */}
      <div className="space-y-1">
        <h2 className="text-[#1A1A1A] text-[20px] sm:text-[24px] font-bold tracking-tight">
          Join us
        </h2>
        <p className="text-neutral-500 text-sm font-light">
          Current Openings
        </p>
      </div>

      {/* Inputs & Search Controls Row */}
      <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-white border border-[#EDE9E1] rounded-[14px] p-5 shadow-sm">
        
        {/* "What" Input block */}
        <div className="md:col-span-5 space-y-1 text-left">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
            What
          </span>
          <div className="relative">
            <input
              type="text"
              placeholder="Job title or skill"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-lg pl-3 pr-10 py-2.5 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 h-11"
            />
            <Search className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* "Where" Input block */}
        <div className="md:col-span-5 space-y-1 text-left">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
            Where
          </span>
          <div className="relative">
            <input
              type="text"
              placeholder="City, State/Province or Country"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-lg pl-3 pr-10 py-2.5 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 h-11"
            />
            <MapPin className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Submit Search Button */}
        <div className="md:col-span-2">
          <Button variant="unstyled" size="auto"
            type="submit"
            className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-[13.5px] font-semibold py-2.5 px-4 rounded-lg transition duration-205 flex items-center justify-center shadow-sm hover:scale-[1.02] active:scale-95 h-11 cursor-pointer"
          >
            Search
          </Button>
        </div>

      </form>

      {/* List of active vacancy cards */}
      <div className="space-y-0.5 mt-4">
        <AnimatePresence mode="popLayout">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <motion.div
                key={job.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={() => router.push(`/career/${job.slug}`)}
                className="bg-white hover:bg-neutral-50/50 p-6 border-b border-[#EDE9E1] transition duration-200 cursor-pointer flex justify-between items-start group relative first:rounded-t-[14px]"
                id={`vacancy-card-${job.slug}`}
              >
                <div className="space-y-3.5 pr-4 flex-1 text-left">
                  {/* Title Row */}
                  <h4 className="text-[#01652f] text-[15px] sm:text-[17.5px] font-bold group-hover:underline transition leading-none">
                    {job.title}
                  </h4>

                  {/* Location and department */}
                  <p className="text-neutral-500 font-medium text-xs sm:text-[13.5px] leading-none">
                    {[job.location, job.department].filter(Boolean).join(' · ')}
                  </p>

                  <p className="text-neutral-700 text-xs sm:text-[13px] leading-relaxed font-sans pr-4 font-light">
                    {job.summary}
                  </p>
                </div>

                {/* Right Align Metadata */}
                <div className="text-right flex flex-col justify-start items-end shrink-0 py-0.5 space-y-1.5 md:space-y-2 select-none">
                  <span className="text-[12.5px] text-neutral-800 font-bold tracking-wide">
                    {job.jobType}
                  </span>
                  {job.deadline && (
                    <span className="text-[12px] text-neutral-500 font-light leading-none">
                      Apply by {formatPublishedDate(job.deadline)}
                    </span>
                  )}
                </div>

              </motion.div>
            ))
          ) : (
            <div className="bg-white border border-[#EDE9E1] rounded-[14px] p-8 sm:p-12 text-center text-neutral-500 text-sm font-light shadow-sm">
              No active job openings match your current search and filters.
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
