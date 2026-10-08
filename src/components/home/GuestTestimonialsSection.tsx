import React from 'react';
import { Star } from 'lucide-react';
import { Container } from "@/components/ui/Container";

export default function GuestTestimonialsSection() {
  return (
    <section className="py-24 bg-[#F4F5F6] border-t border-neutral-200/20" id="testimonials-section">
      <Container>
        
        <div className="text-center space-y-3 mb-14">
          <span className="text-[13px] sm:text-[14px] font-sans font-normal tracking-[0.12em] text-neutral-850 uppercase block">
            GUEST TESTIMONIALS
          </span>
          <h2 className="font-sans font-normal text-3xl sm:text-[38px] text-neutral-900 tracking-tight">
            Stories of Transformation
          </h2>
        </div>

        {/* Grid of 3 precise minimal cards matching screenshot exactly */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3].map((item, idx) => (
            <div 
              key={idx} 
              id={`testimonial-card-exact-${idx}`}
              className="bg-white p-8 rounded-[16px] border border-neutral-200/30 shadow-[0_4px_25px_rgba(0,0,0,0.015)] flex flex-col justify-between min-h-[310px]"
            >
              <div>
                {/* Name Header */}
                <h4 className="font-sans font-normal text-[#1A1A1A] text-[19px] sm:text-[20px] tracking-tight text-left">
                  Denzil Noronha
                </h4>
                
                {/* Rating Stars clustered closely under the name */}
                <div className="flex items-center gap-[3px] text-[#01652F] mt-[8px]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current stroke-none" />
                  ))}
                </div>

                {/* Comment Text with clean spacing */}
                <p className="text-[#333333] font-sans font-light text-[15px] sm:text-[15.5px] leading-relaxed mt-7 text-left">
                  “is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley”
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Pagination Dots */}
        <div className="flex justify-center items-center gap-2.5 mt-12 select-none">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#01652F]" />
        </div>

      </Container>
    </section>
  );
}
