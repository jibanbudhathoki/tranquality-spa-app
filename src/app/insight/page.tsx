import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsightCarousel from '@/components/insight/InsightCarousel';
import { INSIGHTS_DATA } from '@/data/insight.data';
import { Container } from '@/components/ui/Container';

export default function InsightListingPage() {
  return (
    <div className="min-h-screen bg-[#EFE9DF] text-[#1A1A1A] flex flex-col font-sans" id="insights-list-root">
      <Header />

      <Container className="flex-grow w-full py-10 md:py-16 text-left relative">
        <h1 className="text-[#1A1A1A] text-2xl sm:text-3xl font-semibold tracking-tight mb-8" id="insights-page-title">
          Insights
        </h1>

        <InsightCarousel insights={INSIGHTS_DATA} />
      </Container>

      <Footer />
    </div>
  );
}
