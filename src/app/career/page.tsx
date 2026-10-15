import React from 'react';
import { CareerPageContent } from '@/components/career/CareerListClient';
import { getCareers } from '@/server/cms-content';

export default async function CareerPage() {
  const jobs = await getCareers();
  return <CareerPageContent jobs={jobs} />;
}
