'use client';

import React from 'react';
import { Button } from "@/components/ui/Button";
import { motion } from 'motion/react';

interface ServiceCardData {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice60: number;
  basePrice90: number;
  basePrice120: number;
}

interface CheckoutViewProps {
  selectedService: ServiceCardData | null;
  selectedDur: number;
  selectedTimeSlot: string;
  formatSelectedDate: (dateVal: string) => string;
  selectedDate: string;
  couponCode: string;
  setCouponCode: (val: string) => void;
  couponError: string;
  couponDiscountPercent: number;
  handleApplyCoupon: () => void;
  netServicePrice: number;
  taxAmount: number;
  totalAmount: number;
  handleMakePayment: () => void;
  setBookingStep: (step: 'catalog' | 'schedule' | 'details') => void;
}

export default function CheckoutView({
  selectedService,
  selectedDur,
  selectedTimeSlot,
  formatSelectedDate,
  selectedDate,
  couponCode,
  setCouponCode,
  couponError,
  couponDiscountPercent,
  handleApplyCoupon,
  netServicePrice,
  taxAmount,
  totalAmount,
  handleMakePayment,
  setBookingStep,
}: CheckoutViewProps) {
  return (
    <motion.div
      key="details-view"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-5xl mx-auto space-y-4"
    >
      {/* Back breadcrumb link */}
      <Button variant="unstyled" size="auto"
        onClick={() => setBookingStep('schedule')}
        className="inline-flex items-center gap-2 text-[#01652f] hover:underline font-bold text-xs select-none mb-2"
      >
        &larr; Return to Schedule
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Card: Booking Details & Apply Coupon */}
        <div className="md:col-span-7 bg-white rounded-[24px] border border-[#ECE6DB] p-6 sm:p-8 shadow-[0_8px_30px_rgba(224,218,206,0.35)] space-y-8 text-left">
          
          {/* Section Title */}
          <div>
            <h2 className="text-[25px] font-normal text-neutral-800 tracking-tight pb-3">
              Booking Details
            </h2>
            
            {/* Key-Value Details matching visual lines */}
            <div className="space-y-4 pt-4">
              
              {/* Service Row */}
              <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-[#F5F2EB]">
                <span className="font-sans text-[13.5px] text-neutral-400 font-medium w-28 shrink-0">
                  Service :
                </span>
                <span className="font-sans text-[13.5px] text-neutral-800 font-bold mt-1 sm:mt-0 tracking-tight">
                  {selectedService?.title} {selectedDur} Minutes
                </span>
              </div>

              {/* Location Row */}
              <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-[#F5F2EB]">
                <span className="font-sans text-[13.5px] text-neutral-400 font-medium w-28 shrink-0">
                  Location :
                </span>
                <span className="font-sans text-[13.5px] text-neutral-800 font-bold mt-1 sm:mt-0 tracking-tight">
                  Hotel Soaltee
                </span>
              </div>

              {/* Date & Time Row */}
              <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-[#F5F2EB]">
                <span className="font-sans text-[13.5px] text-neutral-400 font-medium w-28 shrink-0">
                  Date & Time :
                </span>
                <span className="font-sans text-[13.5px] text-neutral-800 font-bold mt-1 sm:mt-0 tracking-tight">
                  {selectedTimeSlot}, {formatSelectedDate(selectedDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Apply Coupon Part */}
          <div className="space-y-4 pt-2">
            <h3 className="text-[21px] font-normal text-neutral-800 tracking-tight">
              Apply Coupon
            </h3>
            <p className="text-[12px] text-neutral-400 font-light leading-relaxed">
              Choose and add an additional discount on your booking
            </p>
            
            <div className="space-y-3 max-w-sm">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="w-full bg-white border border-[#DCD6C8] rounded-xl px-4 py-2.5 text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/40 shadow-inner h-11"
              />
              
              {couponError && (
                <p className="text-xs text-red-650 font-medium mt-1">
                  ⚠️ {couponError}
                </p>
              )}
              {couponDiscountPercent > 0 && (
                <p className="text-xs text-emerald-700 font-bold mt-1">
                  ✓ Coupon code successfully applied! ({couponDiscountPercent}% discount applied)
                </p>
              )}

              <Button variant="unstyled" size="auto"
                type="button"
                onClick={handleApplyCoupon}
                className="bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-semibold px-6 py-2.5 rounded-xl transition shadow-sm cursor-pointer select-none"
              >
                Apply Coupon
              </Button>
            </div>
          </div>

        </div>

        {/* Right Card: Summary & Pay Button */}
        <div className="md:col-span-5 bg-white rounded-[24px] border border-[#ECE6DB] p-6 sm:p-8 shadow-[0_8px_30px_rgba(224,218,206,0.35)] space-y-6 md:sticky md:top-28 text-left w-full">
          
          {/* Title */}
          <h2 className="text-[25px] font-normal text-neutral-800 tracking-tight border-b border-[#F5F2EB]/60 pb-3">
            Summary
          </h2>

          <div className="space-y-4 pt-1">
            {/* Service Price Row */}
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-neutral-500 font-normal">Service Price :</span>
              <span className="text-neutral-800 font-semibold">Rs {netServicePrice.toFixed(2)}</span>
            </div>

            {/* Tax Row */}
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-neutral-500 font-normal">Tax (13%) :</span>
              <span className="text-neutral-800 font-semibold">Rs {taxAmount.toFixed(2)}</span>
            </div>

            {/* Separator line */}
            <div className="border-t border-[#F5F2EB] my-1.5" />

            {/* Total Amount in bold green */}
            <div className="flex justify-between items-center text-[15.5px]">
              <span className="text-neutral-800 font-bold">Total Amount</span>
              <span className="text-[#01652f] font-extrabold text-[17.5px] tracking-tight">
                Rs {totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Make Payment Button */}
          <Button variant="unstyled" size="auto"
            onClick={handleMakePayment}
            className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-widest py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] flex justify-center items-center h-12 cursor-pointer select-none"
          >
            Make Payment
          </Button>
        </div>

      </div>
    </motion.div>
  );
}
