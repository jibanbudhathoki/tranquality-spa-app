import React from 'react';
import { Button } from "@/components/ui/Button";
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Receipt } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NotFoundView() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex flex-col font-sans relative overflow-hidden">
      <Header />
      <div className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-4 relative z-10 max-w-md mx-auto">
        <div className="w-14 h-14 rounded-full bg-[#01652f]/10 flex items-center justify-center text-[#01652f] animate-pulse">
          <Receipt className="w-6 h-6" />
        </div>
        <h2 className="font-sans font-bold text-lg text-neutral-800 uppercase tracking-wider">Searching reservation history...</h2>
        <p className="text-xs text-neutral-450 leading-relaxed">
          Fetching secure calendar entry. If you just created this, wait a moment or check your local cache.
        </p>
        <Button variant="unstyled" size="auto"
          id="notfound-back-home-btn"
          onClick={() => router.push('/booking')} 
          className="px-5 py-2.5 bg-[#01652f] text-white text-xs font-bold uppercase rounded-lg tracking-wider transition-all hover:bg-[#014e24]"
        >
          Back to Bookings Catalog
        </Button>
      </div>
      <Footer />
    </div>
  );
}
