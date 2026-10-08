"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useSpa } from '@/providers/spa-provider';
import { SPECIAL_OFFERS } from '@/data/spa.data';
import { Container } from "@/components/ui/Container";

interface SpecialOffersSectionProps {
  onOpenLocationModal: () => void;
}

export default function SpecialOffersSection({
  onOpenLocationModal,
}: SpecialOffersSectionProps) {
  const { currentLocation } = useSpa();
  const [offerIndex, setOfferIndex] = useState(0);
  const offersScrollRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const cardWidthWithGap = 390;
    const newIndex = Math.round(scrollLeft / cardWidthWithGap);
    if (
      newIndex !== offerIndex &&
      newIndex >= 0 &&
      newIndex < SPECIAL_OFFERS.length
    ) {
      setOfferIndex(newIndex);
    }
  };

  const scrollToOffer = (index: number) => {
    if (offersScrollRef.current) {
      const container = offersScrollRef.current;
      const cardWidthWithGap = 390;
      container.scrollTo({
        left: index * cardWidthWithGap,
        behavior: "smooth",
      });
      setOfferIndex(index);
    }
  };

  return (
    <section
      className="py-20 bg-[#D8DADB] border-y border-neutral-300/40"
      id="special-offers"
    >
      <Container>
        <div className="text-center space-y-5">
          <h2 className="font-sans font-medium text-3xl sm:text-[36px] text-neutral-900 tracking-tight">
            Special Offers
          </h2>

          {/* Interactive Location Bar matching mockup exactly */}
          <div className="inline-flex items-center justify-between gap-6 bg-white pl-6 pr-3 py-3 rounded-[20px] border border-neutral-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] w-full max-w-lg mx-auto">
            <div className="flex items-center gap-2.5 text-neutral-800 font-medium text-sm">
              <MapPin className="w-4 h-4 text-black shrink-0" />
              <span className="font-sans font-normal text-neutral-800 tracking-wide text-left">
                {currentLocation.id === "soaltee"
                  ? "Kathmandu - soalteee hotel"
                  : `${currentLocation.city} - ${currentLocation.hotelName.toLowerCase()}`}
              </span>
            </div>
            <Button variant="unstyled" size="auto"
              id="change-location-offers-btn"
              onClick={onOpenLocationModal}
              className="text-xs font-semibold text-neutral-800 border border-neutral-200 px-4 py-2.5 rounded-[12px] bg-white hover:bg-neutral-50 transition cursor-pointer shrink-0 shadow-sm"
            >
              Change location
            </Button>
          </div>

          <p className="text-sm sm:text-base text-neutral-800 font-sans tracking-wide leading-relaxed">
            "Exclusive deals available at different locations from, 10 AM – 12
            PM."
          </p>
        </div>

        {/* Style to hide scrollbar gracefully on all web browsers */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `,
          }}
        />

        {/* Offers Horizontal Scrolling Carousel */}
        <div className="relative mt-12 overflow-hidden">
          <div
            ref={offersScrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto gap-8 pb-8 px-4 no-scrollbar snap-x snap-mandatory scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {SPECIAL_OFFERS.map((offer, idx) => (
              <div
                key={offer.id}
                id={`special-offer-card-${offer.id}`}
                className="bg-transparent flex flex-col group w-[372px] shrink-0 snap-start offer-card-item focus:outline-none"
              >
                {/* Top Image Portion */}
                <div className="relative h-[358px] w-full rounded-[12px] overflow-hidden bg-neutral-100 z-0">
                  <Image
                    src={offer.imageUrl}
                    alt={offer.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none" />
                </div>

                <div className="relative mx-[15px] -mt-[90px] min-h-[215px] rounded-[12px] overflow-hidden border border-neutral-200/50 shadow-[0_12px_32px_rgba(0,0,0,0.03)] flex flex-col z-10 group-hover:shadow-[0_16px_45px_rgba(0,0,0,0.06)] transition duration-300">
                  {/* Top Portion: Frosted Glass */}
                  <div className="bg-white/80 backdrop-blur-[12px] flex-1 flex flex-col items-center justify-end pb-3 pt-6 px-4 text-center border-b border-neutral-100">
                    <h3 className="font-sans font-light text-neutral-800 text-[19px] sm:text-[21px] tracking-tight leading-snug">
                      {offer.title}
                    </h3>
                    <p className="font-sans font-light text-[#596579] text-[18px] sm:text-[20px] tracking-tight leading-snug mt-1">
                      {offer.duration} Min
                    </p>
                  </div>

                  {/* Bottom Portion: Solid White */}
                  <div className="bg-white flex-1 flex flex-col items-center justify-start pt-3 pb-6 px-4 text-center">
                    <p className="font-sans font-light text-[#8A94A6] text-[15px] sm:text-[16px] tracking-tight leading-snug mb-3">
                      {offer.category}
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-[#01652F] font-medium text-[20px] sm:text-[22px] tracking-wide">
                        Rs {offer.discountPrice}
                      </span>
                      <span className="text-[#8A94A6] line-through text-[16px] sm:text-[18px] font-normal">
                        Rs {offer.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Swipe Indicator Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-6">
          {SPECIAL_OFFERS.map((_, idx) => (
            <Button variant="unstyled" size="auto"
              key={idx}
              onClick={() => scrollToOffer(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer h-2.5 ${
                offerIndex === idx
                  ? "w-2.5 bg-[#01652F]"
                  : "w-2 bg-white border border-neutral-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
