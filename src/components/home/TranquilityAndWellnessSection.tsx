'use client';

import React from 'react';
import Image from 'next/image';
import { Users, Crown } from 'lucide-react';
import { Container } from "@/components/ui/Container";
import { useSpa } from '@/providers/spa-provider';

// Shown until the CMS settings provide the section (or when they fail to load)
const FALLBACK = {
  title: 'Tranquility & Wellness',
  description:
    'Tranquility Spa is your wellness escape for the body, mind, and soul. Our team of experienced and well-skilled therapists ensures your need for self-care is met in an unmatched, lavish ambiance. Come, unwind, refresh, and savor unparalleled hospitality at Tranquility Spa outlets.',
  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
  stats: [
    { value: '1.5 M +', label: 'Happy clients' },
    { value: '17 +', label: 'Years of Service' },
    { value: '250 +', label: 'Expert Therapists' },
  ],
  features: [
    {
      title: 'Expert Therapists',
      description: 'Discover expert spa therapies with skilled therapists, holistic techniques, and natural products for total body and mind renewal.',
    },
    {
      title: 'Luxurious Ambiance',
      description: 'Relax in a luxurious spa ambiance with soothing aromas, calming interiors, and serene spaces designed for indulgence and wellness.',
    },
  ],
};

const FEATURE_ICONS = [Users, Crown];

export default function TranquilityAndWellnessSection() {
  const { wellness } = useSpa().settings;
  const title = wellness?.title ?? FALLBACK.title;
  const description = wellness?.description ?? FALLBACK.description;
  const image = wellness?.image ?? FALLBACK.image;
  const stats = wellness?.stats.length ? wellness.stats : FALLBACK.stats;
  const features = wellness?.features.length ? wellness.features : FALLBACK.features;

  return (
    <section className="py-12 sm:py-20 bg-[#F4F3F0] border-y border-neutral-100/40" id="intro-section">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[70px] items-start">
          
          {/* Left Image Section */}
          <div className="lg:col-span-6 relative h-[420px] sm:h-[520px] lg:h-[632px] w-full max-w-[646px] rounded-[12px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.25)] group">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-102 transition duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#014E24]/5 pointer-events-none" />
          </div>

          {/* Right Information Section */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <div>
              <h2 className="font-lato font-medium text-[24px] sm:text-[34px] text-black tracking-normal leading-none mb-4">
                {title}
              </h2>
              <p className="font-lato font-normal text-[16px] sm:text-[18px] text-[#7F7F7F] leading-[1.4]">
                {description}
              </p>
            </div>

            {/* Stats Block - Left Aligned and Styled exactly as target */}
            <div className="grid grid-cols-3 gap-3 justify-between items-start w-full max-w-[568px] mt-6 sm:mt-[40px] text-left">
              {stats.map((stat) => (
                <div key={`${stat.value}-${stat.label}`} className="flex flex-col">
                  <p className="font-lato font-bold text-[#01652F] text-[24px] sm:text-[40px] leading-none whitespace-nowrap">{stat.value}</p>
                  <p className="font-lato font-normal text-[14px] sm:text-[16px] text-[#7F7F7F] leading-normal mt-2">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Feature Cards Grid - Bento-style white floating cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-[30px]">
              {features.map((feature, index) => {
                const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
                return (
                  <div
                    key={feature.title}
                    className="pt-[25px] pb-[25px] px-[21px] bg-white rounded-[12px] border border-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-350 w-full sm:max-w-[281px] sm:min-h-[278px] flex flex-col justify-start text-left"
                  >
                    <div className="w-12 h-[50px] rounded-[12px] bg-[#01652F] flex items-center justify-center text-white shadow-sm shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-lato font-medium text-[16px] sm:text-[18px] text-black leading-none mt-[20px]">{feature.title}</h4>
                    <p className="font-lato font-normal text-[15px] sm:text-[16px] text-[#7F7F7F] leading-[1.4] mt-[15px]">{feature.description}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
