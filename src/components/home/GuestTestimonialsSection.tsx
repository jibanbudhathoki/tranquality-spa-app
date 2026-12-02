import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { Container } from "@/components/ui/Container";
import { Testimonial } from '@/types/cms.types';

// Guest testimonials from the CMS. The CMS has no star rating, so none is shown.
export default function GuestTestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-14 sm:py-24 bg-[#F4F5F6] border-t border-neutral-200/20" id="testimonials-section">
      <Container>
        
        <div className="text-center space-y-3 mb-8 sm:mb-14">
          <span className="text-[13px] sm:text-[14px] font-sans font-normal tracking-[0.12em] text-neutral-850 uppercase block">
            GUEST TESTIMONIALS
          </span>
          <h2 className="font-sans font-normal text-[24px] sm:text-[38px] text-neutral-900 tracking-tight">
            Stories of Transformation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              id={`testimonial-card-${testimonial.id}`}
              className="bg-white p-8 rounded-[16px] border border-neutral-200/30 shadow-[0_4px_25px_rgba(0,0,0,0.015)] flex flex-col min-h-[310px]"
            >
              <div className="flex items-center gap-3.5">
                {testimonial.image ? (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-neutral-100">
                    <Image src={testimonial.image} alt={testimonial.name} fill sizes="48px" className="object-cover" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#01652F]/10 text-[#01652F] flex items-center justify-center shrink-0 font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div className="text-left min-w-0">
                  <h4 className="font-sans font-normal text-[#1A1A1A] text-[16px] sm:text-[20px] tracking-tight leading-snug line-clamp-2">
                    {testimonial.name}
                  </h4>
                  {testimonial.customerType && (
                    <p className="text-[12.5px] text-neutral-500">{testimonial.customerType}</p>
                  )}
                </div>
              </div>

              <Quote className="w-6 h-6 text-[#01652F]/25 fill-current mt-6" />
              <p className="text-[#333333] font-sans font-light text-[14px] sm:text-[15.5px] leading-relaxed mt-2 text-left">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
