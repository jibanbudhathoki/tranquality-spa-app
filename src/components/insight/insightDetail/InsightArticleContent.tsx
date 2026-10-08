'use client';

import React, { useState } from 'react';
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
  const imageUrl = activeArticle.bannerImage || '/assets/career.jpg';

  return (
    <>
      <Container className="mt-8 md:mt-12 mb-20">
        <main className="max-w-[1140px] mx-auto w-full flex-grow text-left flex flex-col">
          
          {/* Banner Image (sharp corners, aligned with text) */}
          <div className="w-full h-[250px] sm:h-[350px] md:h-[450px] mb-8 bg-neutral-200">
            <img
              src={imageUrl}
              alt={activeArticle.alt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Heading */}
          <h1 className="text-[#01652f] text-2xl sm:text-[28px] md:text-[32px] font-medium tracking-tight leading-tight mb-2" id="insight-title-field">
            {activeArticle.title}
          </h1>

          {/* Author / Date */}
          <p className="text-neutral-500 text-[13px] md:text-[14px] mb-6">
            {activeArticle.date} - By {activeArticle.author}
          </p>

          {/* Paragraph 1 */}
          <p className="text-[#1A1A1A] text-[14.5px] leading-relaxed mb-8">
            In today’s fast-moving world, stress shows up in all kinds of ways – tight shoulders, restless sleep, low energy, and even irritability. While there are countless methods to unwind, few are as deeply soothing and scientifically backed as heat therapies. From Steam & Saunas, to hot stone massage and warm oil massages, heat has a remarkable ability to relax the body and refresh the mind.
          </p>

          {/* Point Checklist */}
          <div className="space-y-6" id="detailed-checklist-container">
            
            {/* Item Block 1 */}
            <div className="space-y-2">
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                1. Heat relaxes Muscles and Releases Tension
              </h3>
              <div className="pl-[22px] space-y-1 text-[14.5px] text-[#1A1A1A] leading-relaxed">
                <p>
                  When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
                </p>
                <p>
                  Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
                </p>
              </div>
            </div>

            {/* Item Block 2 */}
            <div className="space-y-2">
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                1. Heat relaxes Muscles and Releases Tension
              </h3>
              <div className="pl-[22px] space-y-1 text-[14.5px] text-[#1A1A1A] leading-relaxed">
                <p>
                  When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
                </p>
                <p>
                  Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
                </p>
              </div>
            </div>

            {/* Item Block 3 */}
            <div className="space-y-2">
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                1. Heat relaxes Muscles and Releases Tension
              </h3>
              <div className="pl-[22px] space-y-1 text-[14.5px] text-[#1A1A1A] leading-relaxed">
                <p>
                  When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
                </p>
                <p>
                  Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
                </p>
              </div>
            </div>

            {/* Item Block 4 */}
            <div className="space-y-2">
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                1. Heat relaxes Muscles and Releases Tension
              </h3>
              <div className="pl-[22px] space-y-1 text-[14.5px] text-[#1A1A1A] leading-relaxed">
                <p>
                  When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
                </p>
                <p>
                  Result: Your body naturally shifts from a &quot;fight or flight&quot; state into a calmer, restorative state.
                </p>
              </div>
            </div>

            {/* Item Block 5 */}
            <div className="space-y-2">
              <h3 className="text-[#01652f] text-[15.5px] sm:text-[16px] font-medium leading-normal">
                1. Heat relaxes Muscles and Releases Tension
              </h3>
              <div className="pl-[22px] space-y-1 text-[14.5px] text-[#1A1A1A] leading-relaxed">
                <p>
                  When heat penetrates the muscles, it increases blood flow and reduces stiffness. Tight muscles loosen, allowing pain and tension to melt away.
                </p>
                <p>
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
