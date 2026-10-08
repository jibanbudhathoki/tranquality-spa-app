'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { AnimatePresence } from 'motion/react';
import { Container } from '@/components/ui/Container';
import PaymentDetailsForm from '@/components/payment/PaymentDetailsForm';

export function PaymentPageContent() {
  return (
    <div className="min-h-screen bg-[#F5F2EB] text-neutral-800 flex flex-col font-sans relative overflow-hidden" id="bank-payment-page-root">
      <div className="absolute top-[10%] left-[-20%] w-[600px] h-[600px] bg-white rounded-full opacity-60 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-15%] w-[650px] h-[650px] bg-white rounded-full opacity-65 blur-[130px] pointer-events-none z-0" />

      <Header />

      <Container className="py-12 md:py-16 flex-grow relative z-10 w-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          <PaymentDetailsForm />
        </AnimatePresence>
      </Container>

      <Footer />
    </div>
  );
}
