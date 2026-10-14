import React, { Suspense } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { BookingPageContent } from '@/components/booking/BookingClient';
import { getServices } from '@/server/services';

export default async function BookingPage() {
  const services = await getServices();

  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F5F2EB] flex flex-col font-sans">
        <Header />
        <div className="flex-grow flex items-center justify-center p-8 text-center text-xs font-bold text-neutral-400">
          Loading reservation schedule...
        </div>
        <Footer />
      </div>
    }>
      <BookingPageContent services={services} />
    </Suspense>
  );
}
