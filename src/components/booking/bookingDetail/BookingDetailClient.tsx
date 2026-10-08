'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { useSpa } from '@/providers/spa-provider';
import { Booking } from '@/types/booking.types';
import { SPA_OUTLETS } from '@/data/spa.data';
import { CheckCircle, MapPin, Calendar, Clock, User, Phone, Mail, Receipt, Trash2, Printer, Compass, ArrowLeft, Share2, XCircle, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BookingDetailCard from '@/components/booking/bookingDetail/BookingDetail';
import CancelModal from '@/components/booking/bookingDetail/CancelModal';
import NotFoundView from '@/components/booking/bookingDetail/NotFoundView';
import { Container } from '@/components/ui/Container';

export function BookingDetailPageContent({ id }: { id: string }) {
  const router = useRouter();
  const { bookings, cancelBooking } = useSpa();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && id) {
      const found = bookings.find(b => b.id === id);
      if (found) {
        setBooking(found);
      }
    }
  }, [id, bookings]);

  if (!booking) {
    return <NotFoundView />;
  }

  const handleCancelReservation = () => {
    cancelBooking(booking.id);
    router.push('/booking?canceled=true');
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const targetOutlet = SPA_OUTLETS.find(o => o.id === booking.locationId);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-neutral-800 flex flex-col font-sans relative overflow-hidden" id="booking-detail-root">
      
      <div className="absolute top-[12%] left-[-20%] w-[600px] h-[600px] bg-[#FFFFFF] rounded-full opacity-70 blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[55%] right-[-15%] w-[650px] h-[650px] bg-[#FFFFFF] rounded-full opacity-65 blur-[125px] pointer-events-none z-0" />

      <Header />

      <Container className="py-10 flex-grow w-full relative z-10">
        
        <BookingDetailCard
          booking={booking}
          targetOutlet={targetOutlet}
          setShowCancelConfirm={setShowCancelConfirm}
          handlePrint={handlePrint}
        />
        <CancelModal 
          showCancelConfirm={showCancelConfirm} 
          setShowCancelConfirm={setShowCancelConfirm} 
          handleCancelReservation={handleCancelReservation} 
        />

      </Container>

      <Footer />
    </div>
  );
}
