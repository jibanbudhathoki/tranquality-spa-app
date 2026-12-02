import React from 'react';
import { Button } from "@/components/ui/Button";
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Career } from '@/types/cms.types';
import { formatPublishedDate } from '@/lib/utils';

interface CareerDetailHeroProps {
  job: Career;
  setIsApplying: (val: boolean) => void;
  handleShareEmail: () => void;
  shareSuccess: boolean;
}

export default function CareerDetailHero({ job, setIsApplying, handleShareEmail, shareSuccess }: CareerDetailHeroProps) {
  return (
    <div className="relative w-full overflow-hidden bg-neutral-900 border-b border-neutral-100" id="detail-hero">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1920&auto=format&fit=crop"
          alt="Tranquility Spa Pool Sanctuary"
          fill
          className="object-cover opacity-50 pointer-events-none scale-102"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Precise dark backdrop tint overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/75 via-neutral-900/60 to-neutral-950/80" />
      </div>

      {/* Banner main details vertically centered and left aligned inside 1240 max-width wrapper */}
      <Container className="relative z-10 py-6 md:py-14 text-left">
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Top subtitle exactly as screenshot: Tranquility spa and wellness | Full time */}
          <p className="text-white/90 text-xs sm:text-[14px] tracking-wide font-normal">
            {['Tranquility Spa and Wellness', job.jobType, job.department].filter(Boolean).join(' | ')}
          </p>

          {/* Title exactly as screenshot: Spa Manager */}
          <h1 className="text-white text-[24px] sm:text-[40px] font-medium leading-none tracking-tight">
            {job.title}
          </h1>

          {/* Sub-details exactly as screenshot: Kalanki , Kathmandu   Posted on 05/20/2026 */}
          <div className="text-white/90 text-xs sm:text-[14px] font-normal tracking-wide space-y-1">
            <span>
              {[job.location, job.deadline && `Apply by ${formatPublishedDate(job.deadline)}`].filter(Boolean).join('   ·   ')}
            </span>
          </div>

          {/* Side-by-side Button Actions exactly as screenshot */}
          <div className="flex flex-wrap items-center gap-4 pt-4 select-none">
            <Button variant="unstyled" size="auto"
              onClick={() => setIsApplying(true)}
              className="bg-[#01652f] hover:bg-[#014e24] text-white text-[13.5px] font-medium py-2.5 px-6 rounded transition duration-150 cursor-pointer shadow-sm hover:scale-[1.01] active:scale-95"
            >
              I'm interested
            </Button>
            
            <Button variant="unstyled" size="auto"
              onClick={handleShareEmail}
              className="border border-white/80 hover:bg-white/10 text-white text-[13.5px] font-medium py-2.5 px-6 rounded transition duration-150 cursor-pointer flex items-center gap-2"
            >
              {shareSuccess ? 'Link Prepared!' : 'Share job via email'}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
