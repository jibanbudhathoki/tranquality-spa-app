'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import InsightCard, { ArticleCardData } from './InsightCard';

interface InsightCarouselProps {
  articles: ArticleCardData[];
  emptyMessage?: string;
}

export default function InsightCarousel({ articles, emptyMessage = 'Nothing published yet.' }: InsightCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to display/hide left/right scroll anchors
  const checkScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollState, { passive: true });
      // Initial check
      checkScrollState();
      // Handle resize check
      window.addEventListener('resize', checkScrollState);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollState);
      window.removeEventListener('resize', checkScrollState);
    };
  }, [articles]);

  // Handle click scroll buttons
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 330; // standard container spacing
      scrollContainerRef.current.scrollBy({
        left: -cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 330;
      scrollContainerRef.current.scrollBy({
        left: cardWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full" id="insights-carousel-wrapper">
      
      {/* Scroll Left Button Circle */}
      <Button variant="unstyled" size="auto"
        onClick={scrollLeft}
        type="button"
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200/80 shadow-md flex items-center justify-center transition-all ${
          canScrollLeft ? 'opacity-100 scale-100 cursor-pointer' : 'opacity-0 scale-90 pointer-events-none'
        }`}
        aria-label="Scroll insights left"
      >
        <ChevronLeft className="w-5 h-5 text-neutral-800" />
      </Button>

      {/* Scroll Right Button Circle */}
      <Button variant="unstyled" size="auto"
        onClick={scrollRight}
        type="button"
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200/80 shadow-md flex items-center justify-center transition-all ${
          canScrollRight ? 'opacity-100 scale-100 cursor-pointer' : 'opacity-0 scale-90 pointer-events-none'
        }`}
        aria-label="Scroll insights right"
      >
        <ChevronRight className="w-5 h-5 text-neutral-800" />
      </Button>

      {/* Core Horizontal Scroll area containing white blog cards */}
      <div
        ref={scrollContainerRef}
        className="w-full overflow-x-auto flex gap-6 pb-6 select-none no-scrollbar scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        id="insights-cards-scroller"
      >
        {articles.length > 0 ? (
          articles.map((article) => <InsightCard key={article.key} article={article} />)
        ) : (
          <p className="text-neutral-500 text-sm py-6 sm:py-10">{emptyMessage}</p>
        )}
      </div>

    </div>
  );
}
