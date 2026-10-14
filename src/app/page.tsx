import React from 'react';
import { HomePageContent } from '@/components/home/HomePageClient';
import { getServices } from '@/server/services';

const SIGNATURE_SERVICE_COUNT = 3;

export default async function HomePage() {
  const services = await getServices();
  const signatureServices = services.filter((service) => service.image).slice(0, SIGNATURE_SERVICE_COUNT);

  return <HomePageContent signatureServices={signatureServices} />;
}
