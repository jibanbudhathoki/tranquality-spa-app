import React from 'react';
import { notFound } from 'next/navigation';
import { MembershipDetail } from '@/components/membership/membershipDetail/MembershipDetail';
import { getMembershipTier } from '@/server/memberships';

export default async function MembershipDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const tier = await getMembershipTier(decodeURIComponent((await params).id));
  if (!tier) notFound();
  return <MembershipDetail tier={tier} />;
}
