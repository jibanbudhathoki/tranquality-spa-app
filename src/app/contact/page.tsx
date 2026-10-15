import React from 'react';
import { ContactPageContent } from '@/components/contact/ContactClient';
import { getFaqs } from '@/server/cms-content';

export default async function ContactPage() {
  const faqs = await getFaqs();
  return <ContactPageContent faqs={faqs} />;
}
