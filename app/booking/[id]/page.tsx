'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { BookingDetailPageContent } from '@/components/booking/bookingDetail/BookingDetailClient';

export default function BookingDetailPage() {
  const { id } = useParams() as { id: string };
  return <BookingDetailPageContent id={id} />;
}
