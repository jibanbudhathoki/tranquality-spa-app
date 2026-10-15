import React from 'react';
import { HomePageContent } from '@/components/home/HomePageClient';
import { getServices } from '@/server/services';
import { getBanners, getPartners, getTestimonials } from '@/server/cms-content';

const SIGNATURE_SERVICE_COUNT = 3;

export default async function HomePage() {
  const [services, banners, testimonials, partners] = await Promise.all([
    getServices(),
    getBanners(),
    getTestimonials(),
    getPartners(),
  ]);
  const signatureServices = services.filter((service) => service.image).slice(0, SIGNATURE_SERVICE_COUNT);

  return (
    <HomePageContent
      signatureServices={signatureServices}
      banners={banners}
      testimonials={testimonials}
      partners={partners}
    />
  );
}
