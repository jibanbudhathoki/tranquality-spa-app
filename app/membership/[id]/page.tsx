'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { MembershipDetail } from '@/components/membership/membershipDetail/MembershipDetail';

export default function MembershipDetailPage() {
  const { id } = useParams() as { id: string };
  return <MembershipDetail id={id} />;
}
