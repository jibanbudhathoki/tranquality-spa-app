import React, { Suspense } from 'react';
import { PaymentPageContent } from '@/components/payment/PaymentClient';

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F5F2EB] flex flex-col font-sans">
        <div className="flex-grow flex items-center justify-center p-8 text-center text-xs font-bold text-neutral-400">
          Loading bank transfer portal...
        </div>
      </div>
    }>
      <PaymentPageContent />
    </Suspense>
  );
}
