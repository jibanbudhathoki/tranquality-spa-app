"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MembershipTier } from '@/types/membership.types';
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import MembershipPrivilegeCard from '@/components/membership/Membershipprivilegecard';

const HOME_TIER_COUNT = 3;

export default function MembershipPrivilegesSection({ tiers: allTiers }: { tiers: MembershipTier[] }) {
  // Purchasable tiers come first (see getMembershipTiers); the rest are on /membership
  const tiers = allTiers.slice(0, HOME_TIER_COUNT);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // The card whose left edge is nearest the row's left edge is the current one
  const cardOffsets = () =>
    Array.from(scrollRef.current?.children ?? []).map((card) => (card as HTMLElement).offsetLeft);

  const handleScroll = () => {
    const row = scrollRef.current;
    if (!row) return;
    const offsets = cardOffsets();
    const start = offsets[0] ?? 0;
    let nearest = 0;
    offsets.forEach((left, i) => {
      if (Math.abs(left - start - row.scrollLeft) < Math.abs(offsets[nearest] - start - row.scrollLeft)) nearest = i;
    });
    if (nearest !== activeIndex) setActiveIndex(nearest);
  };

  const scrollToCard = (index: number) => {
    const row = scrollRef.current;
    const offsets = cardOffsets();
    if (!row || offsets[index] === undefined) return;
    row.scrollTo({ left: offsets[index] - offsets[0], behavior: "smooth" });
    setActiveIndex(index);
  };

  // Nothing to show when IMS has no tiers or is unreachable
  if (tiers.length === 0) return null;

  return (
    <section
      className="relative py-14 sm:py-20 lg:py-24 bg-neutral-950 overflow-hidden"
      id="membership-section"
    >
      {/* Soft Blurred Spa Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/mem.jpg"
          alt="Spa backdrop ambient"
          fill
          sizes="100vw"
          className="object-cover opacity-50 select-none scale-105 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
      </div>

      <Container className="relative z-10 text-white">
        <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12 lg:mb-16">
          <h2 className="font-sans font-light text-[24px] sm:text-[40px] tracking-tight text-white">
            Membership Privileges
          </h2>
          <p className="text-sm sm:text-[17px] text-white/95 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Enroll in any of our membership programs and enjoy exclusive
            discounts, gift cards, and other benefits.
          </p>
        </div>

        {/* Membership tier cards: a swipeable row on phones and tablets, a 3-column grid on desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-px-4 sm:scroll-px-6 gap-4 sm:gap-6 -mx-4 sm:-mx-6 px-4 sm:px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:mx-auto lg:px-0 lg:pb-0 max-w-6xl"
        >
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="w-[80%] max-w-[330px] sm:w-[340px] sm:max-w-none shrink-0 snap-start lg:w-auto"
            >
              <MembershipPrivilegeCard tier={tier} />
            </div>
          ))}
        </div>

        {/* Swipe indicator dots (phones and tablets) */}
        <div className="flex items-center justify-center gap-2.5 mt-6 lg:hidden">
          {tiers.map((tier, idx) => (
            <Button
              variant="unstyled"
              size="auto"
              key={tier.id}
              onClick={() => scrollToCard(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer h-2.5 ${
                activeIndex === idx ? "w-2.5 bg-white" : "w-2 bg-white/35"
              }`}
              aria-label={`Show ${tier.name}`}
            />
          ))}
        </div>

        {allTiers.length > tiers.length && (
          <div className="text-center mt-8 lg:mt-12">
            <Link
              href="/membership"
              className="inline-block border border-white/70 hover:bg-white hover:text-neutral-900 text-white text-[14px] lg:text-[15px] font-medium px-6 py-3 rounded-[12px] transition duration-200"
            >
              View all memberships
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
