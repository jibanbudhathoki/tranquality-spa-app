import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface ArticleCardData {
  key: string;
  href: string;
  title: string;
  date?: string; // already formatted
  image?: string;
  summary?: string;
}

const FALLBACK_IMAGE = '/assets/insights.jpg';

// Card used by the Insights and Blog listings
export default function InsightCard({ article }: { article: ArticleCardData }) {
  return (
    <Link
      href={article.href}
      className="min-w-[280px] max-w-[295px] sm:min-w-[290px] sm:max-w-[290px] md:min-w-[285px] md:max-w-[285px] bg-white rounded-2xl border border-neutral-100 shadow-[0_6px_20px_rgba(0,0,0,0.045)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col overflow-hidden group shrink-0 active:scale-98"
      id={`article-card-${article.key}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={article.image ?? FALLBACK_IMAGE}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover border-b border-neutral-50 group-hover:scale-103 transition-transform duration-300 pointer-events-none"
        />
      </div>

      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-[#1A1A1A] text-[14.5px] font-bold leading-normal tracking-tight line-clamp-3 group-hover:text-[#01652f] transition-all">
            {article.title}
          </h3>
          {article.summary && (
            <p className="text-neutral-500 text-[12.5px] leading-relaxed line-clamp-3">{article.summary}</p>
          )}
        </div>
        {article.date && <p className="text-neutral-500 text-xs font-light tracking-wide pt-1">{article.date}</p>}
      </div>
    </Link>
  );
}
