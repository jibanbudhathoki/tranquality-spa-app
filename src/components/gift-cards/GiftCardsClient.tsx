'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import GiftCardForm from '@/components/gift-cards/GiftCardForm';
import { Container } from '@/components/ui/Container';

export function GiftCardsPageContent() {
  return (
    <div className="min-h-screen bg-[#F5F2EB]/90 text-[#1A1A1A] flex flex-col font-sans" id="gift-cards-page-root">
      <Header />

      <Container className="py-6 sm:py-10 flex-grow w-full">
        <GiftCardForm />
      </Container>

      <Footer />
    </div>
  );
}
