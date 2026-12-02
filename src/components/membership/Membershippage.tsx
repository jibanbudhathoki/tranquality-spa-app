'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { MembershipTier } from '@/types/membership.types';
import MembershipCard from '@/components/membership/Membershipcard';
import { Container } from '@/components/ui/Container';
import CurrentMembershipBanner from '@/components/membership/CurrentMembershipBanner';
import { useSession } from '@/hooks/use-auth';
import { groupTiersByCategory, membershipStatus } from '@/lib/membership';

export function MembershipPage({ tiers }: { tiers: MembershipTier[] }) {
  const membership = useSession().data?.membership;
  const isActiveMember = membership ? membershipStatus(membership).active : false;

  return (
    <div className="min-h-screen bg-[#F5F2EB]/50 text-[#1A1A1A] flex flex-col font-sans" id="membership-page-root">
      <Header />

      <Container className="py-6 sm:py-10 flex-grow w-full text-left">
        <div className="mb-6 sm:mb-10" id="membership-intro-titles">
          <h1 className="text-[#1A1A1A] text-[24px] sm:text-[32px] font-normal tracking-tight leading-tight">
            Available Memberships
          </h1>
          <p className="text-[#666666] text-[14px] mt-2 font-light">
            Explore our membership options and join the Tranquility Spa community.
          </p>
        </div>

        {membership && (
          <div className="mb-8 sm:mb-10">
            <CurrentMembershipBanner membership={membership} />
          </div>
        )}

        {tiers.length > 0 ? (
          <div className="space-y-10 sm:space-y-14 mb-8 sm:mb-12">
            {groupTiersByCategory(tiers).map((group) => (
              <section key={group.id} aria-labelledby={`membership-category-${group.id}`}>
                <h2
                  id={`membership-category-${group.id}`}
                  className="text-[#1A1A1A] text-[19px] sm:text-[24px] font-normal tracking-tight mb-5 sm:mb-6"
                >
                  {group.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {group.tiers.map((tier) => (
                    <MembershipCard
                      key={tier.id}
                      tier={tier}
                      current={tier.id === membership?.tierId}
                      currentActive={tier.id === membership?.tierId && isActiveMember}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="text-[#666666] text-[14px] mb-8 sm:mb-12">
            Memberships are unavailable right now. Please check back soon or contact us.
          </p>
        )}
      </Container>

      <Footer />
    </div>
  );
}
