import React from 'react';
import ArticleLayout, { RichText } from '@/components/insight/ArticleLayout';
import { formatPublishedDate } from '@/lib/utils';
import { InsightDetail } from '@/types/cms.types';

export default function InsightArticleContent({ insight }: { insight: InsightDetail }) {
  return (
    <ArticleLayout
      title={insight.title}
      image={insight.image}
      date={formatPublishedDate(insight.publishedAt)}
      backHref="/insight"
      backLabel="All Insights"
    >
      <RichText html={insight.intro} className="mb-8" />

      <div className="space-y-6">
        {insight.sections.map((section, index) => (
          <div key={index} className="space-y-2">
            {section.heading && (
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                {index + 1}. {section.heading}
              </h3>
            )}
            <RichText html={section.body} className="pl-[22px]" />
          </div>
        ))}
      </div>
    </ArticleLayout>
  );
}
