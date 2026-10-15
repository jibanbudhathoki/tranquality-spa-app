import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailPageContent } from '@/components/booking/ServiceDetailClient';
import { getServices } from '@/server/services';

interface ServiceDetailPageProps {
  params: Promise<{ id: string }>; // API service id of one duration, e.g. "1" = Balinese 90 min
}

async function findService(id: string) {
  const serviceId = Number(id);
  const services = await getServices();
  for (const service of services) {
    const option = service.options.find((o) => o.id === serviceId);
    if (option) return { service, option };
  }
  return null;
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const found = await findService((await params).id);
  return { title: found ? `${found.service.title} | Tranquility Spa & Wellness` : 'Service not found' };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const found = await findService((await params).id);
  if (!found) notFound();
  return <ServiceDetailPageContent service={found.service} option={found.option} />;
}
