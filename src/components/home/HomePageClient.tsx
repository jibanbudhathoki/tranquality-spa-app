'use client';

import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import LocationModal from '@/components/common/LocationModal';

import HeroSection from '@/components/home/HeroSection';
import TranquilityAndWellnessSection from '@/components/home/TranquilityAndWellnessSection';
import SpecialOffersSection from '@/components/home/SpecialOffersSection';
import MembershipPrivilegesSection from '@/components/home/MembershipPrivilegesSection';
import FindSpaNearMeSection from '@/components/home/FindSpaNearMeSection';
import SignatureServicesSection from '@/components/home/SignatureServicesSection';
import DualActionBannerSection from '@/components/home/DualActionBannerSection';
import TrustedBrandsSection from '@/components/home/TrustedBrandsSection';
import WarmCtaBanner from '@/components/home/WarmCtaBanner';
import GuestTestimonialsSection from '@/components/home/GuestTestimonialsSection';
import AppPromoSection from '@/components/home/AppPromoSection';
import { Service } from '@/types/service.types';
import { Banner, Partner, Testimonial } from '@/types/cms.types';

interface HomePageContentProps {
  initialServices: { branchId?: string; services: Service[] }; // server-rendered list for the default branch
  banners: Banner[];
  testimonials: Testimonial[];
  partners: Partner[];
}

export function HomePageContent({ initialServices, banners, testimonials, partners }: HomePageContentProps) {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const handleOpenLocationModal = () => setIsLocationModalOpen(true);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans" id="homepage-root">
      <Header />

      <HeroSection banners={banners} />
      <TranquilityAndWellnessSection />
      <SpecialOffersSection onOpenLocationModal={handleOpenLocationModal} />
      <MembershipPrivilegesSection />
      <FindSpaNearMeSection />
      <SignatureServicesSection initialServices={initialServices} onOpenLocationModal={handleOpenLocationModal} />
      <DualActionBannerSection />
      <TrustedBrandsSection partners={partners} />
      <WarmCtaBanner />
      <GuestTestimonialsSection testimonials={testimonials} />
      <AppPromoSection />

      <Footer />

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
}
