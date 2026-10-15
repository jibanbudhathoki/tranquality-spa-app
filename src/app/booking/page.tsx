import React from 'react';
import { redirect } from 'next/navigation';
import { BookingPageContent } from '@/components/booking/BookingClient';
import { getOutlets } from '@/server/outlets';
import { getServices } from '@/server/services';

interface BookingPageProps {
  searchParams: Promise<{ serviceId?: string }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  // Old links used /booking?serviceId=1; services now have their own page
  const { serviceId } = await searchParams;
  if (serviceId && /^\d+$/.test(serviceId)) redirect(`/booking/${serviceId}`);

  // Pre-render the default branch's services (the site-wide location starts at the first outlet)
  const defaultBranchId = (await getOutlets())[0]?.id;
  const services = await getServices(defaultBranchId);
  return <BookingPageContent initialServices={{ branchId: defaultBranchId, services }} />;
}
