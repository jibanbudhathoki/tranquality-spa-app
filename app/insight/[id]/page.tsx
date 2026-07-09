'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { InsightDetailPageContent } from '@/components/insight/insightDetail/InsightDetailClient';

export default function InsightDetailPage() {
  const { id } = useParams() as { id: string };
  return <InsightDetailPageContent id={id} />;
}
