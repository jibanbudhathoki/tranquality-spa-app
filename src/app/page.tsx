import React from 'react';
import { HomePageContent } from '@/components/home/HomePageClient';
import { getServices } from '@/server/services';
import { getOutlets } from '@/server/outlets';
import { getBanners, getPartners, getTestimonials } from '@/server/cms-content';
import { getMembershipTiers } from '@/server/memberships';

export default async function HomePage() {
  // Pre-render the default branch's services (the site-wide location starts at the first outlet)
  const defaultBranchId = (await getOutlets())[0]?.id;
  const [services, banners, testimonials, partners, membershipTiers] = await Promise.all([
    getServices(defaultBranchId),
    getBanners(),
    getTestimonials(),
    getPartners(),
    getMembershipTiers(),
  ]);

  return (
    <HomePageContent
      initialServices={{ branchId: defaultBranchId, services }}
      banners={banners}
      testimonials={testimonials}
      partners={partners}
      membershipTiers={membershipTiers}
    />
  );
}
