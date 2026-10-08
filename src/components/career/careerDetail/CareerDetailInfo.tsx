import React from 'react';

export default function CareerDetailInfo() {
  return (
    <div className="lg:col-span-4 lg:border-l lg:border-neutral-100 lg:pl-10 space-y-6" id="career-right-column">
      
      <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
        Job Information
      </h2>

      <div className="space-y-5" id="job-info-list">
        {/* Meta Item: Department */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            Department Name
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            Operations
          </span>
        </div>

        {/* Meta Item: Date Opened */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            Date Opened
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            06/10/2026
          </span>
        </div>

        {/* Meta Item: Job Type */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            Job Type
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            Full time
          </span>
        </div>

        {/* Meta Item: Induatry with exact replica spelling error */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            Induatry
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            Retail
          </span>
        </div>

        {/* Meta Item: Work Experience */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            Work Experience
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            5 plus years
          </span>
        </div>

        {/* Meta Item: City */}
        <div className="space-y-1">
          <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">
            City
          </span>
          <span className="text-[14px] text-neutral-800 font-normal">
            Kathmandu
          </span>
        </div>
      </div>

    </div>
  );
}
