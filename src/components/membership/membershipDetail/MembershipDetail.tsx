'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import MembershipInfoPanel from '@/components/membership/membershipDetail/MembershipInfoPanel';
import MembershipPaymentForm from '@/components/membership/membershipDetail/MembershipPaymentForm';
import { Container } from '@/components/ui/Container';
import { MembershipTier } from '@/types/membership.types';

export function MembershipDetail({ tier }: { tier: MembershipTier }) {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1A1A1A] flex flex-col font-sans relative overflow-hidden" id="membership-detail-root-container">
      <div className="absolute top-[15%] left-[-15%] w-[550px] h-[550px] bg-white rounded-full opacity-60 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full opacity-65 blur-[120px] pointer-events-none z-0" />

      <Header />

      <Container className="py-6 md:py-16 flex-grow w-full relative z-10 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start w-full">
          <MembershipInfoPanel tier={tier} />
          <MembershipPaymentForm tier={tier} />
        </div>
      </Container>

      <Footer />
    </div>
  );
}
