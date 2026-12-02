import React from 'react';
import { ChevronDown } from 'lucide-react';
import { RichText } from '@/components/insight/ArticleLayout';
import { Faq } from '@/types/cms.types';

// Frequently asked questions from the CMS, as a native <details> accordion
export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="mt-10 md:mt-20 text-left" id="faq-section">
      <div className="text-center space-y-3 mb-6 sm:mb-10">
        <span className="text-[13px] sm:text-[14px] font-sans font-normal tracking-[0.12em] text-neutral-700 uppercase block">
          Need help?
        </span>
        <h2 className="font-sans font-normal text-[24px] sm:text-[36px] text-neutral-900 tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={faq.id}
            open={index === 0}
            className="group bg-[#F5F5F7] rounded-[20px] border border-transparent open:bg-white open:border-[#ECE5DB] open:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 [&::-webkit-details-marker]:hidden">
              <span className="text-[14px] sm:text-[15.5px] font-semibold text-[#1A1A1A]">{faq.question}</span>
              <ChevronDown className="w-5 h-5 shrink-0 text-[#01652f] transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-6 pb-6 -mt-1">
              <RichText html={faq.answer} className="text-neutral-600" />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
