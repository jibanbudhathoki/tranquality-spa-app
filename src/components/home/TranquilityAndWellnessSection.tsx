import React from 'react';
import Image from 'next/image';
import { Users, Crown } from 'lucide-react';
import { Container } from "@/components/ui/Container";

export default function TranquilityAndWellnessSection() {
  return (
    <section className="py-20 bg-[#F4F3F0] border-y border-neutral-100/40" id="intro-section">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[70px] items-start">
          
          {/* Left Image Section */}
          <div className="lg:col-span-6 relative h-[632px] w-full max-w-[646px] rounded-[12px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.25)] group">
            <Image
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
              alt="Tranquility & Wellness Spa Client"
              fill
              className="object-cover group-hover:scale-102 transition duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#014E24]/5 pointer-events-none" />
          </div>

          {/* Right Information Section */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <div>
              <h2 className="font-lato font-medium text-[34px] text-black tracking-normal leading-none mb-4">
                Tranquility & Wellness
              </h2>
              <p className="font-lato font-normal text-[18px] text-[#7F7F7F] leading-[1.4]">
                Tranquility Spa is your wellness escape for the body, mind, and soul. Our team of experienced and well-skilled therapists ensures your need for self-care is met in an unmatched, lavish ambiance. Come, unwind, refresh, and savor unparalleled hospitality at Tranquility Spa outlets.
              </p>
            </div>

            {/* Stats Block - Left Aligned and Styled exactly as target */}
            <div className="grid grid-cols-3 justify-between items-center w-full max-w-[568px] h-[105px] mt-[40px] text-left">
              <div className="flex flex-col">
                <p className="font-lato font-bold text-[#01652F] text-[40px] leading-none">1.5 M +</p>
                <p className="font-lato font-normal text-[16px] text-[#7F7F7F] leading-normal mt-2">Happy clients</p>
              </div>
              <div className="flex flex-col">
                <p className="font-lato font-bold text-[#01652F] text-[40px] leading-none">17 +</p>
                <p className="font-lato font-normal text-[16px] text-[#7F7F7F] leading-normal mt-2">Years of Service</p>
              </div>
              <div className="flex flex-col">
                <p className="font-lato font-bold text-[#01652F] text-[40px] leading-none">250 +</p>
                <p className="font-lato font-normal text-[16px] text-[#7F7F7F] leading-normal mt-2">Expert Therapists</p>
              </div>
            </div>

            {/* Feature Cards Grid - Bento-style white floating cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-[30px]">
              <div className="pt-[25px] pb-[25px] px-[21px] bg-white rounded-[12px] border border-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-350 w-full sm:w-[281px] h-[278px] flex flex-col justify-start text-left">
                <div className="w-12 h-[50px] rounded-[12px] bg-[#01652F] flex items-center justify-center text-white shadow-sm shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-lato font-medium text-[18px] text-black leading-none mt-[20px]">Expert Therapists</h4>
                <p className="font-lato font-normal text-[16px] text-[#7F7F7F] leading-[1.4] mt-[15px]">
                  Discover expert spa therapies with skilled therapists, holistic techniques, and natural products for total body and mind renewal.
                </p>
              </div>

              <div className="pt-[25px] pb-[25px] px-[21px] bg-white rounded-[12px] border border-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-350 w-full sm:w-[281px] h-[278px] flex flex-col justify-start text-left">
                <div className="w-12 h-[50px] rounded-[12px] bg-[#01652F] flex items-center justify-center text-white shadow-sm shrink-0">
                  <Crown className="w-5 h-5" />
                </div>
                <h4 className="font-lato font-medium text-[18px] text-black leading-none mt-[20px]">Luxurious Ambiance</h4>
                <p className="font-lato font-normal text-[16px] text-[#7F7F7F] leading-[1.4] mt-[15px]">
                  Relax in a luxurious spa ambiance with soothing aromas, calming interiors, and serene spaces designed for indulgence and wellness.
                </p>
              </div>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
