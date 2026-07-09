import React from 'react';

export default function CareerDetailContent() {
  return (
    <div className="lg:col-span-8 space-y-9 pr-0 lg:pr-6" id="career-left-column">
      
      {/* Sec A: Job Description */}
      <div className="space-y-4">
        <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
          Job Description
        </h2>
        <div className="space-y-2 text-[13.5px] md:text-[14px] text-neutral-800 font-light leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-12">
            <span className="sm:col-span-2 font-normal text-neutral-500">Position :</span>
            <span className="sm:col-span-10 text-neutral-800 font-medium">Spa Manager</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12">
            <span className="sm:col-span-2 font-normal text-neutral-500">Duration :</span>
            <span className="sm:col-span-10 text-neutral-800">Full-time</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12">
            <span className="sm:col-span-2 font-normal text-neutral-500">Location :</span>
            <span className="sm:col-span-10 text-neutral-800">Kathmandu and other loactions - Nepal</span>
          </div>
        </div>
      </div>

      {/* Sec B: About Tranquility Spa */}
      <div className="space-y-3.5">
        <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
          About Tranquility Spa
        </h2>
        <p className="text-[13.5px] md:text-[14px] text-neutral-700 leading-relaxed font-light text-justify">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release
        </p>
      </div>

      {/* Sec C: Role Overview */}
      <div className="space-y-3.5">
        <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
          Role Overview
        </h2>
        <p className="text-[13.5px] md:text-[14px] text-neutral-700 leading-relaxed font-light text-justify">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release
        </p>
      </div>

      {/* Sec D: Key Responsibilities with exact matches font-light */}
      <div className="space-y-3.5">
        <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
          Key Responsibilities:
        </h2>
        <ul className="space-y-2.5 text-[13.5px] md:text-[14px] text-neutral-700 font-light pl-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <li key={`resp-${i}`} className="flex items-start gap-2">
              <span className="text-neutral-400 mt-1 shrink-0">•</span>
              <span>Lorem Ipsum is simply dummy text of the printing and typesetting indust</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sec E: Requirements / Qualifications & Skills */}
      <div className="space-y-3.5">
        <h2 className="text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight">
          Requirements / Qualifications & Skills::
        </h2>
        <ul className="space-y-2.5 text-[13.5px] md:text-[14px] text-neutral-700 font-light pl-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <li key={`req-${i}`} className="flex items-start gap-2">
              <span className="text-neutral-400 mt-1 shrink-0">•</span>
              <span>Lorem Ipsum is simply dummy text of the printing and typesetting indust</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
