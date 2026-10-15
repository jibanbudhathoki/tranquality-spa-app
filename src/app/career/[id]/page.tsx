import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CareerDetailPageContent } from '@/components/career/careerDetail/CareerDetailClient';
import { getCareer } from '@/server/cms-content';

interface CareerDetailPageProps {
  params: Promise<{ id: string }>; // the job's slug
}

export async function generateMetadata({ params }: CareerDetailPageProps): Promise<Metadata> {
  const job = await getCareer((await params).id);
  return { title: job ? `${job.title} | Careers at Tranquility Spa` : 'Job not found' };
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const job = await getCareer((await params).id);
  if (!job) notFound();
  return <CareerDetailPageContent job={job} />;
}
