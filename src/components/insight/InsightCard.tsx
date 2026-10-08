'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface InsightCardProps {
  insight: {
    id: string;
    title: string;
    date: string;
    image: string;
    alt: string;
  };
}

export default function InsightCard({ insight }: InsightCardProps) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/insight/${insight.id}`)}
      className="min-w-[280px] max-w-[295px] sm:min-w-[290px] sm:max-w-[290px] md:min-w-[285px] md:max-w-[285px] bg-white rounded-2xl border border-neutral-100 shadow-[0_6px_20px_rgba(0,0,0,0.045)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer group shrink-0 active:scale-98"
      id={`insight-card-${insight.id}`}
    >
      {/* Card Top Image matching rounded top corners */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={insight.image}
          alt={insight.alt}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover border-b border-neutral-50 group-hover:scale-103 transition-transform duration-300 pointer-events-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Card Content exactly matching sizes & alignment of the first screenshot */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <h3 className="text-[#1A1A1A] text-[14.5px] font-bold leading-normal tracking-tight line-clamp-3 group-hover:text-[#01652f] transition-all">
          {insight.title}
        </h3>
        <p className="text-neutral-500 text-xs font-light tracking-wide pt-1">
          {insight.date}
        </p>
      </div>
    </div>
  );
}
