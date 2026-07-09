import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface InsightArticleContentProps {
  activeArticle: {
    id: string;
    title: string;
    author: string;
    date: string;
    bannerImage: string;
    alt: string;
  };
}

export default function InsightArticleContent({ activeArticle }: InsightArticleContentProps) {
  return (
    <>
      {/* 2. Narrower Beautiful Horizontal Banner under Header matching screenshot aspect ratio/sizing */}
      <Container className="mt-6" id="insight-detail-banner-container">
        <div className="relative w-full h-[220px] sm:h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-md">
          <Image
            src={activeArticle.bannerImage}
            alt={activeArticle.alt}
            fill
            priority
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-neutral-900/10" />
        </div>
      </Container>

      {/* 3. Core Text Outline Body Area (aligned to standard margins) */}
      <Container className="mt-6">
        <main className="max-w-[850px] mx-auto py-10 md:py-14 w-full flex-grow text-left space-y-6">
        
        {/* Back Link shortcut */}
        <Link 
          href="/insight" 
          className="inline-flex items-center gap-1 text-[#01652f] hover:underline text-sm font-medium transition mb-2"
          id="back-to-insights-anchor"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Insights</span>
        </Link>

        {/* Heading exactly matching screenshot color (#01652f) and font */}
        <h1 className="text-[#01652f] text-2xl sm:text-[28px] md:text-[31px] font-bold tracking-tight leading-tight" id="insight-title-field">
          {activeArticle.title}
        </h1>

        {/* Author / Date subline exactly as screenshot: April 11 - By Tranquility Spa */}
        <p className="text-neutral-500 font-light text-[13px] md:text-[14px]">
          {activeArticle.date} - By {activeArticle.author}
        </p>

        {/* Paragraph 1 */}
        <p className="text-neutral-700 text-[14.5px] leading-relaxed font-light text-justify pt-1">
          In today's fast-moving world, stress shows up in all kinds of ways – tight shoulders, restless sleep, low energy, and even irritability. While there are countless methods to unwind, few are as deeply soothing and scientifically backed as heat therapies. From Steam & Saunas, to hot stone massage and warm oil massages, heat has a remarkable ability to relax the body and refresh the mind.
        </p>

        {/* Point Checklist 1 to 5 exactly matching number layout and verbatim duplicating content */}
        <div className="space-y-8 pt-4" id="detailed-checklist-container">
          
          {/* Item Block 1 */}
          <div className="space-y-2">
            <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-bold leading-normal">
              1. Heat relaxes Muscles and Releases Tension
            </h3>
            <div className="pl-4 sm:pl-5 space-y-2.5 text-[14px] text-neutral-700 font-light leading-relaxed">
              <p>
                When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
              </p>
              <p className="font-normal text-neutral-800">
                Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
              </p>
            </div>
          </div>

          {/* Item Block 2 */}
          <div className="space-y-2">
            <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-bold leading-normal">
              1. Heat relaxes Muscles and Releases Tension
            </h3>
            <div className="pl-4 sm:pl-5 space-y-2.5 text-[14px] text-neutral-700 font-light leading-relaxed">
              <p>
                When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
              </p>
              <p className="font-normal text-neutral-800">
                Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
              </p>
            </div>
          </div>

          {/* Item Block 3 */}
          <div className="space-y-2">
            <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-bold leading-normal">
              1. Heat relaxes Muscles and Releases Tension
            </h3>
            <div className="pl-4 sm:pl-5 space-y-2.5 text-[14px] text-neutral-700 font-light leading-relaxed">
              <p>
                When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
              </p>
              <p className="font-normal text-neutral-800">
                Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
              </p>
            </div>
          </div>

          {/* Item Block 4 */}
          <div className="space-y-2">
            <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-bold leading-normal">
              1. Heat relaxes Muscles and Releases Tension
            </h3>
            <div className="pl-4 sm:pl-5 space-y-2.5 text-[14px] text-neutral-700 font-light leading-relaxed">
              <p>
                When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
              </p>
              <p className="font-normal text-neutral-800">
                Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
              </p>
            </div>
          </div>

          {/* Item Block 5 */}
          <div className="space-y-2">
            <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-bold leading-normal">
              1. Heat relaxes Muscles and Releases Tension
            </h3>
            <div className="pl-4 sm:pl-5 space-y-2.5 text-[14px] text-neutral-700 font-light leading-relaxed">
              <p>
                When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
              </p>
              <p className="font-normal text-neutral-800">
                Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
              </p>
            </div>
          </div>

        </div>

      </main>
      </Container>
    </>
  );
}
