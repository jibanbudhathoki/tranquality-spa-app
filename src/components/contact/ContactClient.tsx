'use client';

import React from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ContactInfoCard from '@/components/contact/ContactInfoCard';
import ContactMessageForm from '@/components/contact/ContactMessageForm';
import { Container } from '@/components/ui/Container';
import FaqSection from '@/components/contact/FaqSection';
import { Faq } from '@/types/cms.types';

export function ContactPageContent({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="contact-page-root">
      <Header />

      <Container className="flex-grow w-full py-12 md:py-16 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch" id="contact-grid">
          <ContactInfoCard />
          <ContactMessageForm />
        </div>

        <FaqSection faqs={faqs} />
      </Container>

      <Footer />
    </div>
  );
}
