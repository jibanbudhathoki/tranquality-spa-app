import React from 'react';
import { MembershipPage } from '@/components/membership/Membershippage';
import { getMembershipTiers } from '@/server/memberships';

export default async function MembershipPageRoute() {
  return <MembershipPage tiers={await getMembershipTiers()} />;
}
