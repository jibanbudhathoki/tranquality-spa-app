import React from 'react';
import { Career } from '@/types/cms.types';
import { formatPublishedDate } from '@/lib/utils';

export default function CareerDetailInfo({ job }: { job: Career }) {
  const items = [
    ['Department', job.department],
    ['Job Type', job.jobType],
    ['Work Experience', job.experience],
    ['Location', job.location],
    ['Salary', job.salaryRange],
    ['Vacancies', job.vacancies ? String(job.vacancies) : undefined],
    ['Apply By', formatPublishedDate(job.deadline)],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <div className="lg:col-span-4 lg:border-l lg:border-neutral-100 lg:pl-10 space-y-6" id="career-right-column">
      <h2 className="text-[#1A1A1A] text-[15px] md:text-[17px] font-bold tracking-tight">
        Job Information
      </h2>

      <div className="space-y-5" id="job-info-list">
        {items.map(([label, value]) => (
          <div key={label} className="space-y-1">
            <span className="text-neutral-400 text-xs font-light block uppercase tracking-wider">{label}</span>
            <span className="text-[14px] text-neutral-800 font-normal">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
