import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsightCarousel from '@/components/insight/InsightCarousel';
import { Container } from '@/components/ui/Container';
import { getInsights } from '@/server/cms-content';
import { formatPublishedDate } from '@/lib/utils';

export default async function InsightListingPage() {
  const insights = await getInsights();
  const articles = insights.map((insight) => ({
    key: insight.slug,
    href: `/insight/${insight.slug}`,
    title: insight.title,
    date: formatPublishedDate(insight.publishedAt),
    image: insight.image,
  }));

  return (
    <div className="min-h-screen bg-[#EFE9DF] text-[#1A1A1A] flex flex-col font-sans" id="insights-list-root">
      <Header />

      <Container className="flex-grow w-full py-6 md:py-16 text-left relative">
        <h1 className="text-[#1A1A1A] text-[20px] sm:text-3xl font-semibold tracking-tight mb-8" id="insights-page-title">
          Insights
        </h1>

        <InsightCarousel articles={articles} emptyMessage="No insights published yet." />
      </Container>

      <Footer />
    </div>
  );
}
