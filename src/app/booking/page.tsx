import React from 'react';
import { redirect } from 'next/navigation';
import { BookingPageContent } from '@/components/booking/BookingClient';
import { getServices } from '@/server/services';

interface BookingPageProps {
  searchParams: Promise<{ serviceId?: string }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  // Old links used /booking?serviceId=1; services now have their own page
  const { serviceId } = await searchParams;
  if (serviceId && /^\d+$/.test(serviceId)) redirect(`/booking/${serviceId}`);

  const services = await getServices();
  return <BookingPageContent services={services} />;
}
