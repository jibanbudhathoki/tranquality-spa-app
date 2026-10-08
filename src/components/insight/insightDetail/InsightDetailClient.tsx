'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsightArticleContent from '@/components/insight/insightDetail/InsightArticleContent';
import { ALL_INSIGHTS_DETAIL } from '@/data/insight.data';

export function InsightDetailPageContent({ id }: { id: string }) {
  const activeArticle = ALL_INSIGHTS_DETAIL.find(item => item.id === id) || ALL_INSIGHTS_DETAIL[0];

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="insight-detail-root">
      
      <Header />

      <InsightArticleContent activeArticle={activeArticle} />

      <Footer />

    </div>
  );
}
