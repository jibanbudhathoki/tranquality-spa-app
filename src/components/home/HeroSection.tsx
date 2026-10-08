"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function HeroSection() {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroSlides = [
    {
      title: "Reconnect with Your Inner Calm",
      subtitle:
        "Escape the noise. Our sanctuary is designed to restore your natural rhythm through intentional touch and curated stillness. Step inside and rediscover the art of doing nothing at all.",
      bgImage: "/assets/hero1.jpg",
    },
    {
      title: "Revive Your Mind, Body & Soul",
      subtitle:
        "Experience high-altitude herbal oils and hot basalt therapies inside elite 5-star spa outlets across Nepal. Let our expert practitioners guide your wellness retreat today.",
      bgImage:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop",
    },
    {
      title: "Botanical Aromatherapy Escape",
      subtitle:
        "Indulge in 100% organic, hand-milled flower treatments, facial steaming, and traditional Balinese massage methods tailored perfectly for complete spiritual renewal.",
      bgImage:
        "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1920&auto=format&fit=crop",
    },
  ];

  const nextHero = () => setHeroIndex((prev) => (prev + 1) % heroSlides.length);
  const prevHero = () =>
    setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section
      className="relative h-[45vh] min-h-[420px] md:min-h-0 md:h-[85vh] w-full bg-neutral-900 overflow-hidden"
      id="hero-section"
    >
      {/* Carousel Background Images with smooth swap */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroSlides[heroIndex].bgImage}
          alt="Spa Sanctuary"
          fill
          className="object-cover opacity-65 transition-all duration-1000 ease-in-out scale-105"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/20" />
      </div>

      {/* Content Box */}
      <Container className="relative z-10 h-full flex items-center">
        <div className="max-w-[530px] text-white space-y-6">
          <h1 className="font-lato font-medium tracking-normal text-white text-3xl sm:text-4xl md:text-[50px] leading-[1.2]">
            {heroSlides[heroIndex].title}
          </h1>

          <p className="text-white/70 font-lato text-base md:text-[18px] font-normal leading-[1.3] max-w-[530px]">
            {heroSlides[heroIndex].subtitle}
          </p>

          <div className="flex flex-row items-center gap-3 sm:gap-[15px] pt-4 w-full sm:w-auto">
            <a
              href="#signature-services"
              className="flex-1 sm:flex-none px-3 sm:px-6 py-3.5 bg-white text-neutral-900 font-lato text-[13px] sm:text-[18px] font-normal transition-all hover:bg-neutral-100 text-center rounded-none shadow-sm sm:min-w-[210px] h-[52px] flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Explore Our Services
            </a>
            <Link
              href="/booking"
              className="flex-1 sm:flex-none px-3 sm:px-6 py-3.5 bg-white text-[#01652F] font-lato text-[14px] sm:text-[18px] font-normal transition-all hover:bg-neutral-100 text-center rounded-none shadow-sm sm:min-w-[210px] h-[52px] flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>
      </Container>

      {/* Sliders arrows */}
      <Button variant="unstyled" size="auto"
        onClick={prevHero}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full border border-white/20 text-white z-20 transition"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button variant="unstyled" size="auto"
        onClick={nextHero}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full border border-white/20 text-white z-20 transition"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {heroSlides.map((_, idx) => (
          <Button variant="unstyled" size="auto"
            key={idx}
            onClick={() => setHeroIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === heroIndex ? "bg-[#01652F] w-6" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
