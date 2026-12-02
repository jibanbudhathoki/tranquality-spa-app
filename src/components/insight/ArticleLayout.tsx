import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface ArticleLayoutProps {
  title: string;
  image?: string;
  date?: string; // already formatted
  author?: string;
  backHref: string;
  backLabel: string;
  children: React.ReactNode;
}

// Shared layout for Insight and Blog articles
export default function ArticleLayout({ title, image, date, author = 'Tranquility Spa', backHref, backLabel, children }: ArticleLayoutProps) {
  return (
    <Container className="mt-8 md:mt-12 mb-12 sm:mb-20">
      <main className="max-w-[1140px] mx-auto w-full flex-grow text-left flex flex-col">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 self-start mb-6 text-xs font-bold tracking-widest uppercase text-[#01652f] hover:underline"
        >
          <ChevronLeft className="w-4 h-4" />
          {backLabel}
        </Link>

        {image && (
          <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] mb-8 bg-neutral-200">
            <Image src={image} alt={title} fill sizes="(max-width: 1200px) 100vw, 1140px" className="object-cover" priority />
          </div>
        )}

        <h1 className="text-[#01652f] text-[20px] sm:text-[28px] md:text-[32px] font-medium tracking-tight leading-tight mb-2">
          {title}
        </h1>
        <p className="text-neutral-500 text-[13px] md:text-[14px] mb-8">
          {[date, author && `By ${author}`].filter(Boolean).join(' - ')}
        </p>

        {children}
      </main>
    </Container>
  );
}

// Sanitized CMS HTML, styled with the typography plugin to match the article text
export function RichText({ html, className = '' }: { html: string; className?: string }) {
  if (!html) return null;
  return (
    <div
      className={`prose prose-neutral max-w-none text-[14.5px] leading-relaxed text-[#1A1A1A] prose-headings:text-[#01652f] prose-headings:font-medium prose-a:text-[#01652f] ${className}`}
      // Sanitized on the server by cleanHtml()
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
