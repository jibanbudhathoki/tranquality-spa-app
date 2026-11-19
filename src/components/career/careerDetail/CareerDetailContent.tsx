import React from 'react';
import { RichText } from '@/components/insight/ArticleLayout';
import { Career } from '@/types/cms.types';

const SECTION_TITLE = 'text-[#1A1A1A] text-[16px] md:text-[17px] font-bold tracking-tight';

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[13.5px] md:text-[14px] text-neutral-700 font-light pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="text-neutral-400 mt-1 shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CareerDetailContent({ job }: { job: Career }) {
  // Position, job type, location and vacancies already show in the hero and the Job Information column
  return (
    <div className="lg:col-span-8 space-y-9 pr-0 lg:pr-6" id="career-left-column">
      <div className="space-y-4">
        <h2 className={SECTION_TITLE}>Job Description</h2>
        <RichText html={job.description} className="text-[13.5px] md:text-[14px] text-neutral-700 font-light" />
      </div>

      {job.roleOverview && (
        <div className="space-y-3.5">
          <h2 className={SECTION_TITLE}>Role Overview</h2>
          <RichText html={job.roleOverview} className="text-[13.5px] md:text-[14px] text-neutral-700 font-light" />
        </div>
      )}

      {job.responsibilities.length > 0 && (
        <div className="space-y-3.5">
          <h2 className={SECTION_TITLE}>Key Responsibilities</h2>
          <BulletList items={job.responsibilities} />
        </div>
      )}

      {job.requirements.length > 0 && (
        <div className="space-y-3.5">
          <h2 className={SECTION_TITLE}>Requirements / Qualifications &amp; Skills</h2>
          <BulletList items={job.requirements} />
        </div>
      )}
    </div>
  );
}
