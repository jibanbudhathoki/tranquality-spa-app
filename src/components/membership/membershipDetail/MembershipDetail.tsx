'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { MEMBERSHIPS } from '@/data/spa.data';
import MembershipInfoPanel from '@/components/membership/membershipDetail/MembershipInfoPanel';
import MembershipPaymentForm from '@/components/membership/membershipDetail/MembershipPaymentForm';
import { Container } from '@/components/ui/Container';

export function MembershipDetail({ id }: { id: string }) {
  const [tier, setTier] = useState<any | null>(null);

  useEffect(() => {
    if (id) {
      const found = MEMBERSHIPS.find((m) => m.id === id);
      setTier(found || MEMBERSHIPS[0]);
    }
  }, [id]);

  if (!tier) {
    return (
      <div className="min-h-screen bg-[#F5F2EB]/95 flex flex-col font-sans" id="membership-loading-fallback">
        <Header />
        <div className="flex-grow flex items-center justify-center p-8 text-[#01652f] text-sm font-medium">
          Loading membership portal details...
        </div>
        <Footer />
      </div>
    );
  }

  const getServiceLabel = () => {
    if (tier.title === 'Tranquility Premium' || tier.title === 'Tranquility Premium 2' || tier.title === 'Tranquility Luxury') {
      return 'Indoor Membership';
    }
    return tier.title || 'Indoor Membership';
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#1A1A1A] flex flex-col font-sans relative overflow-hidden" id="membership-detail-root-container">
      <div className="absolute top-[15%] left-[-15%] w-[550px] h-[550px] bg-white rounded-full opacity-60 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full opacity-65 blur-[120px] pointer-events-none z-0" />

      <Header />

      <Container className="py-10 md:py-16 flex-grow w-full relative z-10 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start w-full">
          <MembershipInfoPanel tier={tier} getServiceLabel={getServiceLabel} />
          <MembershipPaymentForm />
        </div>
      </Container>

      <Footer />
    </div>
  );
}
