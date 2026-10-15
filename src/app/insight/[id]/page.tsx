import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsightArticleContent from '@/components/insight/insightDetail/InsightArticleContent';
import { getInsight } from '@/server/cms-content';

interface InsightDetailPageProps {
  params: Promise<{ id: string }>; // the insight's slug
}

export async function generateMetadata({ params }: InsightDetailPageProps): Promise<Metadata> {
  const insight = await getInsight((await params).id);
  return { title: insight ? `${insight.title} | Tranquility Spa & Wellness` : 'Insight not found' };
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const insight = await getInsight((await params).id);
  if (!insight) notFound();

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="insight-detail-root">
      <Header />
      <InsightArticleContent insight={insight} />
      <Footer />
    </div>
  );
}
