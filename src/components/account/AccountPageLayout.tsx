'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { AnimatePresence } from 'motion/react';
import { Container } from '@/components/ui/Container';

// Shared page shell for the login, signup and forgot-password cards
export default function AccountPageLayout({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#E5DDCB] text-[#1A1A1A] flex flex-col font-sans relative overflow-hidden" id={id}>
      <div className="absolute top-[12%] left-[-5%] w-[250px] h-[250px] bg-white/50 rounded-full blur-[60px] pointer-events-none z-0" />
      <div className="absolute top-[48%] left-[-8%] w-[230px] h-[230px] bg-white/50 rounded-full blur-[55px] pointer-events-none z-0" />
      <div className="absolute top-[2%] left-[18%] w-[210px] h-[210px] bg-white/45 rounded-full blur-[50px] pointer-events-none z-0" />
      <div className="absolute top-[18%] right-[8%] w-[260px] h-[260px] bg-white/40 rounded-full blur-[65px] pointer-events-none z-0" />

      <Header />

      <Container className="py-10 sm:py-16 flex-grow flex items-center justify-center relative z-10 w-full">
        <AnimatePresence mode="wait">{children}</AnimatePresence>
      </Container>

      <Footer />
    </div>
  );
}
