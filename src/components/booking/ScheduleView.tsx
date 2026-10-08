"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import {
  Clock,
  Tag,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Moon,
  ShieldCheck,
  Heart,
  Zap,
  Sparkles,
  Smile,
  Check,
  Coffee,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Textarea } from '@/components/ui/textarea';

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

interface ScheduleViewProps {
  selectedService: ServiceCardData | null;
  selectedDur: number;
  activeTab: "benefits" | "expect";
  setActiveTab: (tab: "benefits" | "expect") => void;
  selectedDateNum: number;
  setSelectedDateNum: (num: number) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  currentYearMonth: string;
  setCurrentYearMonth: (val: string | ((prev: string) => string)) => void;
  selectedTimeSlot: string;
  setSelectedTimeSlot: (slot: string) => void;
  fullName: string;
  setFullName: (val: string) => void;
  phone: string;
  setPhone: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  notes: string;
  setNotes: (val: string) => void;
  validationError: string;
  setValidationError: (val: string) => void;
  setBookingStep: (step: "catalog" | "schedule" | "details") => void;
  handleProceedToSummaryFromSchedule: (e: React.MouseEvent) => void;
}

export default function ScheduleView({
  selectedService,
  selectedDur,
  activeTab,
  setActiveTab,
  selectedDateNum,
  setSelectedDateNum,
  selectedDate,
  setSelectedDate,
  currentYearMonth,
  setCurrentYearMonth,
  selectedTimeSlot,
  setSelectedTimeSlot,
  fullName,
  setFullName,
  phone,
  setPhone,
  email,
  setEmail,
  notes,
  setNotes,
  validationError,
  setValidationError,
  setBookingStep,
  handleProceedToSummaryFromSchedule,
}: ScheduleViewProps) {
  return (
    <motion.div
      key="schedule-view"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Back navigation button */}
      <div className="text-left">
        <Button variant="unstyled" size="auto"
          onClick={() => setBookingStep("catalog")}
          className="inline-flex items-center gap-2 text-xs text-[#01652f] hover:underline font-bold tracking-widest uppercase transition select-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services Catalog</span>
        </Button>
      </div>

      {/* Two columns layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image, Tabs & Benefits Grid */}
        <div className="lg:col-span-5 md:col-span-12 space-y-6 text-left">
          {/* Service image card */}
          <div className="relative h-64 sm:h-80 w-full rounded-[24px] overflow-hidden shadow-md border border-[#ECE5DB]">
            <Image
              src={
                selectedService?.image ||
                "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
              }
              alt={selectedService?.title || "Treatment image"}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Elegant custom tab selector */}
          <div className="border-b border-[#E0D9CD] flex gap-8 mb-4">
            <Button variant="unstyled" size="auto"
              onClick={() => setActiveTab("benefits")}
              className={`relative pb-3 text-[15px] sm:text-[16px] font-sans font-semibold tracking-tight transition cursor-pointer select-none ${
                activeTab === "benefits"
                  ? "text-[#01652f]"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
            >
              <span>Benefits</span>
              {activeTab === "benefits" && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#01652f]"
                />
              )}
            </Button>
            <Button variant="unstyled" size="auto"
              onClick={() => setActiveTab("expect")}
              className={`relative pb-3 text-[15px] sm:text-[16px] font-sans font-semibold tracking-tight transition cursor-pointer select-none ${
                activeTab === "expect"
                  ? "text-[#01652f]"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
            >
              <span>What to Expect</span>
              {activeTab === "expect" && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#01652f]"
                />
              )}
            </Button>
          </div>

          {/* Tabs content grid */}
          <AnimatePresence mode="wait">
            {activeTab === "benefits" ? (
              <motion.div
                key="tab-benefits"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  {
                    icon: Moon,
                    title: "Better Sleep",
                    desc: "Promotes quality sleep and helps establish better sleep patterns.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Relieves Pain",
                    desc: "Soothes sore muscles, melts away knots, and eases bodily aches for lasting comfort.",
                  },
                  {
                    icon: Heart,
                    title: "Improves Blood Circulation",
                    desc: "Enhances oxygen flow and promotes healthier, more energized tissues.",
                  },
                  {
                    icon: Zap,
                    title: "Balances Energy Flow",
                    desc: "Restores harmony to your body's energy pathways.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[16px] border border-[#ECE5DB] p-5 flex flex-col items-center text-center space-y-3.5 shadow-xs"
                  >
                    <div className="w-12 h-12 bg-[#01652f] rounded-full flex items-center justify-center text-white shadow-xs">
                      <item.icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-[14.5px] text-neutral-800">
                        {item.title}
                      </h4>
                      <p className="font-sans text-[12px] text-neutral-500 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="tab-expect"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  {
                    icon: Smile,
                    title: "Consultation",
                    desc: "A brief discussion about your focus areas and pressure preference.",
                  },
                  {
                    icon: Sparkles,
                    title: "Aromatherapy",
                    desc: "Selection of pure organic essential oils tailored to your mood.",
                  },
                  {
                    icon: Check,
                    title: "Treatment",
                    desc: "A deeply therapeutic full-body session utilizing heated oils.",
                  },
                  {
                    icon: Coffee,
                    title: "Aftercare",
                    desc: "Warm herbal tea and post-treatment recommendations for lasting relief.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[16px] border border-[#ECE5DB] p-5 flex flex-col items-center text-center space-y-3.5 shadow-xs"
                  >
                    <div className="w-12 h-12 bg-[#01652f] rounded-full flex items-center justify-center text-white shadow-xs">
                      <item.icon className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-[14.5px] text-neutral-800">
                        {item.title}
                      </h4>
                      <p className="font-sans text-[12px] text-neutral-500 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Title, branch location, Duration & Price, Date Slider & Time slots */}
        <div className="lg:col-span-7 md:col-span-12 space-y-6 text-left">
          {/* Heading & Branch Location */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="font-sans font-medium text-[28px] sm:text-[34px] text-neutral-800 leading-tight">
              {selectedService?.title}
            </h2>

            {/* Branch Location Pill */}
            <div className="inline-flex items-center gap-1 bg-white border border-[#E0D9CD] text-neutral-700 font-sans font-semibold text-[11px] sm:text-[12px] px-3.5 py-1.5 rounded-full shadow-xs uppercase tracking-wider self-start sm:self-auto select-none">
              <MapPin className="w-3.5 h-3.5 text-[#555a55]" />
              <span>Kathmandu - soaltee</span>
            </div>
          </div>

          {/* Duration & Price Row */}
          <div className="flex flex-row items-center gap-6 text-neutral-850 font-sans text-[14.5px] sm:text-[15.5px] pt-1">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#01652f]" />
              <span>{selectedDur} mins</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#01652f]" />
              <span className="font-semibold text-neutral-800">
                Rs{" "}
                {selectedService
                  ? selectedDur === 60
                    ? selectedService.basePrice60
                    : selectedDur === 90
                      ? selectedService.basePrice90
                      : selectedService.basePrice120
                  : 4500}
              </span>
            </div>
          </div>

          {/* Service Description */}
          <p className="text-neutral-500 font-sans font-light text-[13.5px] sm:text-[14px] leading-relaxed">
            {selectedService?.description}
          </p>

          <div className="border-t border-[#E0D9CD]/50 my-2" />

          {/* "Select Slot" Title */}
          <div className="space-y-4 pt-1">
            <h3 className="text-[#01652f] font-sans font-semibold text-[15px] sm:text-[16px] tracking-wide">
              Select Slot
            </h3>

            {/* Month header control */}
            <div className="flex items-center justify-between select-none">
              <div className="flex items-center gap-3">
                <Button variant="unstyled" size="auto"
                  onClick={() =>
                    setCurrentYearMonth((prev) =>
                      prev === "March 2026" ? "February 2026" : "March 2026",
                    )
                  }
                  className="p-1 hover:bg-[#EAE5DB]/65 rounded-full transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 text-neutral-600" />
                </Button>
                <span className="font-sans font-bold text-[14px] text-neutral-800 uppercase tracking-widest min-w-[110px] text-center">
                  {currentYearMonth}
                </span>
                <Button variant="unstyled" size="auto"
                  onClick={() =>
                    setCurrentYearMonth((prev) =>
                      prev === "March 2026" ? "April 2026" : "March 2026",
                    )
                  }
                  className="p-1 hover:bg-[#EAE5DB]/65 rounded-full transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 text-neutral-600" />
                </Button>
              </div>

              {/* Green Calendar Icon */}
              <div className="p-1.5 rounded-lg bg-[#01652f]/5 text-[#01652f]">
                <Calendar className="w-5 h-5" />
              </div>
            </div>

            {/* Horizontal Date circles list */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-none scroll-smooth">
              {[
                { num: 11, label: "Wed", full: "Wednesday, March 11, 2026" },
                { num: 12, label: "Wed", full: "Thursday, March 12, 2026" },
                { num: 12, label: "Wed", full: "Friday, March 13, 2026" },
                { num: 12, label: "Wed", full: "Saturday, March 14, 2026" },
                { num: 12, label: "Wed", full: "Sunday, March 15, 2026" },
                { num: 12, label: "Wed", full: "Monday, March 16, 2026" },
                { num: 12, label: "Wed", full: "Tuesday, March 17, 2026" },
                { num: 12, label: "Wed", full: "Wednesday, March 18, 2026" },
                { num: 12, label: "Wed", full: "Thursday, March 19, 2026" },
              ].map((day, index) => {
                const isSel = selectedDateNum === index + 11;
                return (
                  <Button variant="unstyled" size="auto"
                    key={index}
                    onClick={() => {
                      setSelectedDateNum(index + 11);
                      setSelectedDate(day.full);
                      setValidationError("");
                    }}
                    className={`w-12 h-12 rounded-full flex flex-col items-center justify-center shrink-0 border transition-all cursor-pointer select-none ${
                      isSel
                        ? "bg-[#01652f] text-white border-[#01652f] font-bold shadow-md scale-102"
                        : "bg-white text-neutral-800 border-[#DDD7CD] hover:bg-neutral-50"
                    }`}
                  >
                    <span className="text-[11px] font-bold leading-none">
                      {index + 11}
                    </span>
                    <span
                      className={`text-[8.5px] uppercase mt-0.5 ${isSel ? "text-white/80" : "text-neutral-500"}`}
                    >
                      {day.label}
                    </span>
                  </Button>
                );
              })}
            </div>

            {/* Available Slot display */}
            <div className="pt-2">
              {selectedDateNum % 2 !== 0 ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      "2:15 PM",
                      "2:30 PM",
                      "2:45 PM",
                      "3:00 PM",
                      "2:15 PM",
                      "2:30 PM",
                      "2:45 PM",
                      "3:00 PM",
                      "2:15 PM",
                      "2:30 PM",
                      "2:45 PM",
                      "3:00 PM",
                    ].map((slot, index) => {
                      return (
                        <Button variant="unstyled" size="auto"
                          key={index}
                          onClick={() => {
                            setSelectedTimeSlot(slot);
                            setValidationError("");
                          }}
                          className={`py-2.5 px-2 rounded-md border text-[13px] font-sans font-medium transition-all text-center cursor-pointer ${
                            selectedTimeSlot === slot
                              ? "bg-white text-[#01652f] border-[#01652f] font-bold shadow-sm"
                              : "bg-white text-neutral-800 border-[#DDD7CD] hover:bg-neutral-50"
                          }`}
                        >
                          {slot}
                        </Button>
                      );
                    })}
                  </div>

                  {/* Guest details form integrated smoothly right below the selected timeslot */}
                  <div className="bg-white/80 backdrop-blur-xs rounded-[24px] border border-[#ECE5DB] p-6 sm:p-7 shadow-[0_4px_20px_rgba(224,218,206,0.18)] text-left space-y-4">
                    <h4 className="text-neutral-800 font-sans font-bold text-base uppercase tracking-wider">
                      Guest Information
                    </h4>
                    <p className="text-xs text-neutral-500 leading-relaxed font-light">
                      Please fill in your secure contact information below to
                      complete reservation block.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-800 font-sans">
                      <div>
                        <span className="text-neutral-500 font-medium block mb-1">
                          Full Name *
                        </span>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-white border border-[#DDD7CD] rounded-lg p-2.5 focus:outline-none focus:border-[#01652f] text-neutral-800 font-medium"
                          placeholder="Pragya Manandhar"
                        />
                      </div>
                      <div>
                        <span className="text-neutral-500 font-medium block mb-1">
                          Phone Number *
                        </span>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white border border-[#DDD7CD] rounded-lg p-2.5 focus:outline-none focus:border-[#01652f] text-neutral-800 font-mono font-medium"
                          placeholder="9841234567"
                        />
                      </div>
                      <div className="col-span-1 sm:col-span-2">
                        <span className="text-neutral-500 font-medium block mb-1">
                          Email Address *
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white border border-[#DDD7CD] rounded-lg p-2.5 focus:outline-none focus:border-[#01652f] text-neutral-800 font-mono font-medium"
                          placeholder="pragya@gmail.com"
                        />
                      </div>
                      <div className="col-span-1 sm:col-span-2">
                        <span className="text-neutral-500 font-medium block mb-1">
                          Special Precautions / Notes (Optional)
                        </span>
                        <Textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full bg-white border border-[#DDD7CD] rounded-lg p-2.5 h-16 resize-none focus:outline-none focus:border-[#01652f] text-neutral-800"
                          placeholder="E.g. room temperature preference, focus areas, allergies..."
                        />
                      </div>
                    </div>

                    {validationError && (
                      <p className="text-xs text-red-650 font-semibold flex items-center gap-1">
                        ⚠️ {validationError}
                      </p>
                    )}

                    {/* Action CTA Button */}
                    <Button variant="unstyled" size="auto"
                      onClick={handleProceedToSummaryFromSchedule}
                      className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-widest py-3.5 rounded-lg shadow-md transition-all active:scale-[0.98] cursor-pointer flex justify-center items-center h-12 font-lato"
                    >
                      Confirm & Proceed to Checkout
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-14 bg-white/60 rounded-2xl border border-dashed border-[#DDD7CD] text-neutral-500 font-sans font-light text-[14px]">
                  No slots available for selected date
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
