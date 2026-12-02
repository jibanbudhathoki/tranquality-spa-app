'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Container } from '@/components/ui/Container';

// Warm background, header and footer shared by the services list and service detail pages
export default function BookingPageShell({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-neutral-800 flex flex-col font-sans relative overflow-hidden" id={id}>
      {/* Soft warm ambient glows */}
      <div className="absolute top-[10%] left-[-22%] w-[650px] h-[650px] bg-[#FFFFFF] rounded-full opacity-70 blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[50%] right-[-18%] w-[700px] h-[700px] bg-[#FFFFFF] rounded-full opacity-65 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[5%] left-[5%] w-[550px] h-[550px] bg-[#FFFFFF] rounded-full opacity-75 blur-[115px] pointer-events-none z-0" />

      <Header />

      <Container className="py-6 sm:py-10 flex-grow relative z-10 w-full">{children}</Container>

      <Footer />
    </div>
  );
}
