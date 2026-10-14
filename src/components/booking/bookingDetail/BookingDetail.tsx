'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter } from 'next/navigation';
import { Outlet } from '@/types/outlet.types';
import { 
  CheckCircle, 
  MapPin, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Receipt, 
  Trash2, 
  Printer, 
  Compass,
  ArrowLeft,
  Share2,
  XCircle,
  Tag
} from 'lucide-react';

interface BookingDetailProps {
  booking: any;
  targetOutlet: Outlet | undefined;
  setShowCancelConfirm: (val: boolean) => void;
  handlePrint: () => void;
}

export default function BookingDetailCard({
  booking,
  targetOutlet,
  setShowCancelConfirm,
  handlePrint
}: BookingDetailProps) {
  const router = useRouter();

  return (
    <>
      {/* Back navigation link */}
      <Button variant="unstyled" size="auto"
        id="detail-back-booking-trigger"
        onClick={() => router.push('/booking')}
        className="inline-flex items-center gap-1.5 text-xs text-[#01652f] hover:underline tracking-wider uppercase font-bold mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>New treatment reservation</span>
      </Button>

      {/* Dynamic Booking Confirmation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left card confirmation details (8 cols) */}
        <div className="md:col-span-8 bg-white rounded-[24px] shadow-[0_8px_30px_rgba(224,218,206,0.35)] border border-[#ECE6DB] overflow-hidden text-left" id="booking-card">
          
          {/* Confirmation Banner Row */}
          <div className="bg-[#01652F] text-white p-6 sm:p-7 flex items-center gap-4 relative overflow-hidden select-none">
            <div className="absolute inset-0 bg-gradient-to-r from-black/15 to-transparent z-0" />
            <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 relative z-10 shadow-sm">
              <CheckCircle className="w-6 h-6 text-emerald-300" />
            </div>
            <div className="relative z-10">
              <span className="text-[9px] font-mono tracking-widest text-emerald-250 uppercase block">
                Booking ID: {booking.id}
              </span>
              <h2 className="font-sans font-bold text-lg sm:text-xl uppercase tracking-wider mt-0.5">
                Treatment Confirmed
              </h2>
              <p className="text-[10px] text-white/70 mt-1 italic">
                Botanical calendar block secured. No pre-payment required.
              </p>
            </div>
          </div>

          {/* Receipt Form Details */}
          <div className="p-6 sm:p-8 space-y-7">
            
            {/* Timing & Destination Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#F5F2EB] text-xs text-neutral-800">
              <div className="space-y-2">
                <span className="text-[10px] uppercase text-neutral-400 font-bold block tracking-wider">Sanctuary Destination</span>
                <p className="font-sans font-bold uppercase text-[#01652f] text-sm">
                  {targetOutlet?.name ?? booking.locationName}
                </p>
                {targetOutlet?.address && (
                  <p className="text-[10.5px] text-neutral-500 leading-relaxed font-mono">
                    📍 {targetOutlet.address}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase text-neutral-400 font-bold block tracking-wider">Appointed Frame</span>
                <p className="font-sans font-bold uppercase text-neutral-800 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  <span>{booking.date}</span>
                </p>
                <p className="font-sans text-neutral-600 font-semibold flex items-center gap-1.5 mt-1 text-[11.5px]">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>{booking.timeSlot}</span>
                </p>
              </div>
            </div>

            {/* Service selected detail */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-400 font-bold block tracking-wider">Wellness Treatment Details</span>
              <div className="bg-[#FAF8F5] px-5 py-3.5 rounded-xl border border-[#ECE6DB] flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-neutral-800 uppercase tracking-tight text-[13px]">
                    {booking.serviceTitle}
                  </h4>
                  <p className="text-[10px] text-neutral-450 mt-1 italic">
                    Private luxury spa treatment reserved with essential oils.
                  </p>
                </div>
                <span className="font-bold text-[#01652F] text-sm bg-[#01652F]/5 px-3 py-1.5 rounded-lg border border-[#01652f]/10">
                  Rs. {booking.servicePrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Guest Profile Details */}
            <div className="space-y-4">
              <span className="text-[10px] uppercase text-neutral-400 font-bold block tracking-wider">Verified Guest Details</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-normal">
                <div className="p-3.5 bg-[#FAF8F5] rounded-xl border border-[#ECE6DB] tracking-wide">
                  <span className="text-[9px] uppercase text-neutral-400 block mb-1">Full Name</span>
                  <p className="font-semibold text-neutral-800">{booking.fullName}</p>
                </div>

                <div className="p-3.5 bg-[#FAF8F5] rounded-xl border border-[#ECE6DB] tracking-wide">
                  <span className="text-[9px] uppercase text-neutral-400 block mb-1">Phone Mobile</span>
                  <p className="font-mono font-semibold text-neutral-800">{booking.phone}</p>
                </div>

                <div className="p-3.5 bg-[#FAF8F5] rounded-xl border border-[#ECE6DB] tracking-wide sm:col-span-2 lg:col-span-1">
                  <span className="text-[9px] uppercase text-neutral-400 block mb-1">Email Address</span>
                  <p className="font-mono font-semibold text-neutral-800 truncate">{booking.email}</p>
                </div>
              </div>

              {booking.notes && (
                <div className="p-4 bg-amber-50/20 rounded-xl border border-[#ECE6DB] text-xs text-neutral-600 leading-relaxed italic">
                  <span className="font-bold text-amber-800 block uppercase text-[9px] mb-1 font-sans tracking-widest">Special request notes</span>
                  "{booking.notes}"
                </div>
              )}
            </div>

            {/* Printable PDF actions */}
            <div className="pt-6 border-t border-[#F5F2EB] flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2 select-none">
                <Button variant="unstyled" size="auto"
                  id="booking-print-btn"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-neutral-500" />
                  <span>Print Ticket</span>
                </Button>
                <Button variant="unstyled" size="auto"
                  id="booking-share-btn"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Your reservation ticket URL has been copied securely!');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-neutral-500" />
                  <span>Copy Link</span>
                </Button>
              </div>

              <Button variant="unstyled" size="auto"
                id="booking-cancel-trigger-btn"
                onClick={() => setShowCancelConfirm(true)}
                className="text-xs tracking-wider font-bold text-red-600 hover:text-red-700 hover:underline uppercase transition cursor-pointer select-none"
              >
                Cancel reservation slot
              </Button>
            </div>

          </div>

        </div>


        {/* Right sidebar quick actions (4 cols) */}
        <div className="md:col-span-4 space-y-6">
          
          {/* Live reservation progress map mock */}
          <div className="bg-[#1E2822] text-[#F5F7F6]/80 p-5 rounded-[24px] border border-white/5 space-y-4 shadow-md text-left">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#9CB2AD] block border-b border-white/5 pb-2">
              Sanctuary Locator Map
            </span>
            
            <div className="relative h-44 w-full bg-[#111A15] rounded-xl overflow-hidden shadow-inner flex flex-col justify-end p-3 border border-white/5 group select-none">
              {/* Simulated map background lines */}
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
              <div className="absolute top-1/2 left-1/3 w-3 h-3 bg-rose-500 rounded-full animate-ping z-0" />
              <div className="absolute top-1/2 left-1/3 w-2.5 h-2.5 bg-rose-600 rounded-full border border-white z-20 shadow-lg" />
              
              <span className="text-[11px] font-bold text-white relative z-20 uppercase tracking-wider block">
                Soaltee Branch Location
              </span>
              <span className="text-[8px] font-mono text-emerald-400 relative z-20 mt-1 block">
                📍 Coordinates Verified Active
              </span>
            </div>

            <div className="text-xs space-y-2.5 leading-relaxed text-[#CBD1CB]">
              <p>
                Need transportation from flight terminals or hotels? Tranquility desk coordinators are available. Call or coordinate directly.
              </p>
              <a 
                href="tel:9887765433" 
                className="text-amber-400 font-bold hover:underline font-mono text-xs block pt-1.5 uppercase"
              >
                ☏ Concierge Desk: 9887765433
              </a>
            </div>
          </div>

          {/* Loyalty Points tracker */}
          <div className="bg-[#EBF3EF] rounded-[24px] border border-[#CBDCCB] p-5 text-xs text-[#0F350F] leading-relaxed text-left space-y-3">
            <h4 className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-[#01652f]">
              <Compass className="w-4 h-4 text-emerald-700" />
              <span>Loyalty Perks Accrued</span>
            </h4>
            <p>
              This luxury session will accrue <strong>450 loyalty club credits</strong>! Maintain this account to redeem credits for free botanical services in Nepal.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}
