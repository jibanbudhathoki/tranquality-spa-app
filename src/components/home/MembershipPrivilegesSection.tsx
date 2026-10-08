import React from "react";
import Image from "next/image";
import { MEMBERSHIPS } from '@/data/spa.data';
import { Container } from "@/components/ui/Container";
import MembershipPrivilegeCard from '@/components/membership/Membershipprivilegecard';

export default function MembershipPrivilegesSection() {
  return (
    <section
      className="relative py-24 bg-neutral-950 overflow-hidden"
      id="membership-section"
    >
      {/* Soft Blurred Spa Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/mem.jpg"
          alt="Spa backdrop ambient"
          fill
          className="object-cover opacity-50 select-none scale-105 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
      </div>

      <Container className="relative z-10 text-white">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="font-sans font-light text-3xl sm:text-[40px] tracking-tight text-white">
            Membership Privileges
          </h2>
          <p className="text-sm sm:text-[17px] text-white/95 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Enroll in any of our membership programs and enjoy exclusive
            discounts, gift cards, and other benefits.
          </p>
        </div>

        {/* Membership tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {MEMBERSHIPS.map((mem) => (
            <MembershipPrivilegeCard key={mem.id} mem={mem} />
          ))}
        </div>
      </Container>
    </section>
  );
}
