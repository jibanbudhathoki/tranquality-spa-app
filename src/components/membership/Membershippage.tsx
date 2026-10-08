'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { MEMBERSHIPS } from '@/data/spa.data';
import { SpaMembership } from '@/types/membership.types';
import MembershipCard from '@/components/membership/Membershipcard';
import { Container } from '@/components/ui/Container';

export function MembershipPage() {
  return (
    <div className="min-h-screen bg-[#F5F2EB]/50 text-[#1A1A1A] flex flex-col font-sans" id="membership-page-root">
      <Header />

      <Container className="py-10 flex-grow w-full text-left">
        <div className="mb-10" id="membership-intro-titles">
          <h1 className="text-[#1A1A1A] text-[32px] font-normal tracking-tight leading-tight">
            Available Memberships
          </h1>
          <p className="text-[#666666] text-[14px] mt-2 font-light">
            Explore our membership options and join the Tranquility Spa community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {MEMBERSHIPS.map((mem) => (
            <MembershipCard key={mem.id} mem={mem as any} />
          ))}
        </div>
      </Container>

      <Footer />
    </div>
  );
}
