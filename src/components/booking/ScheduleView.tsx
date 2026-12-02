"use client";

import React, { useState } from "react";
import Link from "next/link";
import { addDays, format, isBefore, isSameDay, parse, parseISO, startOfToday } from "date-fns";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import {
  Clock,
  Tag,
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
  Minus,
  Plus,
  Users,
  CheckCircle2,
  Lock,
  ShoppingBag,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Service } from '@/types/service.types';
import { formatDuration } from '@/lib/utils';
import { SERVICE_FALLBACK_IMAGE } from '@/components/booking/ServiceCard';
import LocationPill from '@/components/common/LocationPill';
import { useSpa } from '@/providers/spa-provider';
import { useServiceOutlets, useTimeSlots } from '@/hooks/use-schedule';
import { useCart } from '@/providers/cart-provider';
import { MAX_GUESTS } from '@/constants/booking';
import { getApiErrorMessage } from '@/api/client';

const DAYS_SHOWN = 9;

interface ScheduleViewProps {
  selectedService: Service | null;
  selectedDur: number;
  selectedPrice: number;
  serviceOptionId: number | undefined; // API service id of the chosen duration
  activeTab: "benefits" | "expect";
  setActiveTab: (tab: "benefits" | "expect") => void;
  selectedDate: string; // yyyy-MM-dd
  setSelectedDate: (date: string) => void;
  selectedTimeSlot: string;
  setSelectedTimeSlot: (slot: string) => void;
  validationError: string;
  setValidationError: (val: string) => void;
  ensureLoggedIn: () => boolean; // redirects to login and returns false when logged out
}

export default function ScheduleView({
  selectedService,
  selectedDur,
  selectedPrice,
  serviceOptionId,
  activeTab,
  setActiveTab,
  selectedDate: chosenDate,
  setSelectedDate,
  selectedTimeSlot,
  setSelectedTimeSlot,
  validationError,
  setValidationError,
  ensureLoggedIn,
}: ScheduleViewProps) {
  const { currentLocation } = useSpa();
  const [windowStart, setWindowStart] = useState(startOfToday);
  const today = startOfToday();
  const visibleDays = Array.from({ length: DAYS_SHOWN }, (_, i) => addDays(windowStart, i));

  // Branches offering this service; the booking branch is the site-wide location if it offers it
  const { data: serviceOutlets, isLoading: outletsLoading, isError: outletsError } = useServiceOutlets(serviceOptionId);
  // With an open cart the branch is locked to the cart's branch
  const { cart, addToCart, isAdding, openCart } = useCart();
  const cartOutlet = cart?.outlet ?? null;
  // With an open cart the date is locked to the cart's date too
  const cartDate = cart?.date || null;
  const selectedDate = cartDate ?? chosenDate;
  const cartDateHasPassed = Boolean(cartDate && isBefore(parseISO(cartDate), startOfToday()));
  const preferredOutletId = cartOutlet?.id ?? currentLocation?.id;
  // When only one branch offers the service (and there's no cart), book there
  const onlyOutlet = !cartOutlet && serviceOutlets?.length === 1 ? serviceOutlets[0] : null;
  const bookingOutlet = serviceOutlets?.find((outlet) => outlet.id === preferredOutletId) ?? onlyOutlet;
  const notOfferedAtCartOutlet = Boolean(cartOutlet && serviceOutlets && !bookingOutlet);
  const notOfferedAtLocation = Boolean(!cartOutlet && currentLocation && serviceOutlets && !bookingOutlet);

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = async () => {
    if (!ensureLoggedIn()) return;
    if (!selectedService || !serviceOptionId || !bookingOutlet) return;
    if (!selectedTimeSlot) {
      setValidationError("Please choose a time slot.");
      return;
    }
    setValidationError("");
    try {
      await addToCart({
        outlet: bookingOutlet,
        serviceId: serviceOptionId,
        date: selectedDate,
        time: selectedTimeSlot,
        quantity,
      });
      setJustAdded(true);
      setSelectedTimeSlot("");
      setQuantity(1);
    } catch (error) {
      setValidationError(getApiErrorMessage(error, "Could not add this service to your cart. Please try again."));
    }
  };

  const { data: slots, isLoading: slotsLoading, isError: slotsError } = useTimeSlots(
    serviceOptionId,
    bookingOutlet?.id,
    selectedDate,
  );
  // Hide slots that have already started today
  const now = new Date();
  const visibleSlots = (slots ?? []).filter(
    (slot) => !isBefore(parse(slot.start, "hh:mm a", parseISO(selectedDate)), now),
  );

  const slotNotice = cartDateHasPassed
    ? "Your cart's date has already passed. Clear your cart to choose a new date."
    : notOfferedAtCartOutlet
    ? `This service isn't offered at ${cartOutlet?.name}, where your cart is. Complete or clear your cart to book at another branch.`
    : !bookingOutlet
    ? outletsLoading
      ? "Loading branches..."
      : outletsError
        ? "Could not load branches for this service. Please try again."
        : serviceOutlets?.length === 0
          ? "This service isn't available at any branch right now."
          : notOfferedAtLocation
            ? `This service isn't offered at ${currentLocation?.name}. Choose another branch above to see available time slots.`
            : "Choose a branch above to see available time slots"
    : slotsLoading
      ? "Loading time slots..."
      : slotsError
        ? "Could not load time slots. Please try again."
        : visibleSlots.length === 0
          ? "No slots available for selected date"
          : null;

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
        <Link
          href="/booking"
          className="inline-flex items-center gap-2 text-xs text-[#01652f] hover:underline font-bold tracking-widest uppercase transition select-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services Catalog</span>
        </Link>
      </div>

      {/* Two columns layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image, Tabs & Benefits Grid */}
        <div className="lg:col-span-5 md:col-span-12 space-y-6 text-left">
          {/* Service image card */}
          <div className="relative h-64 sm:h-80 w-full rounded-[24px] overflow-hidden shadow-md border border-[#ECE5DB]">
            <Image
              src={selectedService?.image ?? SERVICE_FALLBACK_IMAGE}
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
            <h2 className="font-sans font-medium text-[22px] sm:text-[34px] text-neutral-800 leading-tight">
              {selectedService?.title}
            </h2>

            {/* Branch Location Pill */}
            <LocationPill
              className="self-start sm:self-auto"
              availableOutletIds={serviceOutlets?.map((outlet) => outlet.id)}
              availabilityLoading={outletsLoading}
              selected={cartOutlet ?? bookingOutlet}
              placeholder={outletsLoading ? "Checking branches..." : "Select a branch"}
              onSelect={() => setSelectedTimeSlot("")}
            />
          </div>

          {cartOutlet && (
            <p className="text-[12.5px] text-[#556259] -mt-2">
              Your cart is at <span className="font-semibold text-neutral-800">{cartOutlet.name}</span>, so new services are added there.
              Complete or clear your cart to book at another branch.
            </p>
          )}

          {justAdded && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-[18px] bg-[#01652f]/5 border border-[#01652f]/20 px-5 py-4">
              <p className="flex-1 flex items-center gap-2 text-[14px] font-semibold text-[#01652f]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                Added to your cart
              </p>
              <div className="flex gap-2">
                <Link
                  href="/booking"
                  className="h-10 leading-10 px-4 rounded-[12px] border border-[#DDD7CD] bg-white text-[13px] font-semibold text-neutral-800 hover:bg-neutral-50 transition"
                >
                  Add Another Service
                </Link>
                <Button variant="unstyled" size="auto"
                  onClick={openCart}
                  className="h-10 px-4 rounded-[12px] bg-[#01652f] hover:bg-[#014e24] text-[13px] font-semibold text-white transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  View Cart
                </Button>
              </div>
            </div>
          )}

          {/* Duration & Price Row */}
          <div className="flex flex-row items-center gap-6 text-neutral-850 font-sans text-[14.5px] sm:text-[15.5px] pt-1">
            {selectedDur > 0 && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#01652f]" />
                <span>{formatDuration(selectedDur)}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#01652f]" />
              <span className="font-semibold text-neutral-800">
                Rs {selectedPrice}
              </span>
            </div>
          </div>

          {/* Other durations of this treatment each have their own page */}
          {selectedService && selectedService.options.filter((o) => o.duration > 0).length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-semibold text-[#8C928C] uppercase tracking-widest mr-1">Duration</span>
              {selectedService.options
                .filter((o) => o.duration > 0)
                .map((o) => {
                  const isSelected = o.id === serviceOptionId;
                  return (
                    <Link
                      key={o.id}
                      href={`/booking/${o.id}`}
                      replace
                      scroll={false}
                      aria-current={isSelected ? "page" : undefined}
                      className={`text-[12.5px] px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                        isSelected
                          ? "bg-[#01652f] text-white border border-[#01652f] shadow-sm"
                          : "bg-white hover:bg-neutral-50 border border-[#DDD7CD] text-neutral-700"
                      }`}
                    >
                      {o.duration} min
                    </Link>
                  );
                })}
            </div>
          )}

          <div className="border-t border-[#E0D9CD]/50 my-2" />

          {/* "Select Slot" Title */}
          <div className="space-y-4 pt-1">
            <h3 className="text-[#01652f] font-sans font-semibold text-[14px] sm:text-[16px] tracking-wide">
              Select Slot
            </h3>

            {cartDate ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="inline-flex items-center gap-3 self-start bg-[#01652f] text-white rounded-full pl-4 pr-5 py-2.5 shadow-md select-none">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[13.5px] font-semibold">{format(parseISO(cartDate), "EEEE, d MMMM yyyy")}</span>
                  <Lock className="w-3.5 h-3.5 text-white/80" />
                </div>
                <p className="text-[12.5px] text-[#556259]">
                  Your cart is booked for this date. Complete or clear your cart to choose another date.
                </p>
              </div>
            ) : (
              <>
              {/* Month header control */}
              <div className="flex items-center justify-between select-none">
                <div className="flex items-center gap-3">
                  <Button variant="unstyled" size="auto"
                    onClick={() => setWindowStart((prev) => {
                      const earlier = addDays(prev, -DAYS_SHOWN);
                      return isBefore(earlier, today) ? today : earlier;
                    })}
                    disabled={isSameDay(windowStart, today)}
                    aria-label="Earlier dates"
                    className="p-1 hover:bg-[#EAE5DB]/65 rounded-full transition cursor-pointer disabled:opacity-30 disabled:cursor-default"
                  >
                    <ChevronLeft className="w-5 h-5 text-neutral-600" />
                  </Button>
                  <span className="font-sans font-bold text-[14px] text-neutral-800 uppercase tracking-widest min-w-[110px] text-center">
                    {format(windowStart, "MMMM yyyy")}
                  </span>
                  <Button variant="unstyled" size="auto"
                    onClick={() => setWindowStart((prev) => addDays(prev, DAYS_SHOWN))}
                    aria-label="Later dates"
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
                {visibleDays.map((day) => {
                  const isoDate = format(day, "yyyy-MM-dd");
                  const isSel = selectedDate === isoDate;
                  return (
                    <Button variant="unstyled" size="auto"
                      key={isoDate}
                      onClick={() => {
                        setSelectedDate(isoDate);
                        setSelectedTimeSlot("");
                        setValidationError("");
                      }}
                      className={`w-12 h-12 rounded-full flex flex-col items-center justify-center shrink-0 border transition-all cursor-pointer select-none ${
                        isSel
                          ? "bg-[#01652f] text-white border-[#01652f] font-bold shadow-md scale-102"
                          : "bg-white text-neutral-800 border-[#DDD7CD] hover:bg-neutral-50"
                      }`}
                    >
                      <span className="text-[11px] font-bold leading-none">
                        {format(day, "d")}
                      </span>
                      <span
                        className={`text-[8.5px] uppercase mt-0.5 ${isSel ? "text-white/80" : "text-neutral-500"}`}
                      >
                        {format(day, "EEE")}
                      </span>
                    </Button>
                  );
                })}
              </div>
              </>
            )}

            {/* Available Slot display */}
            <div className="pt-2">
              {slotNotice ? (
                <div className="text-center py-8 sm:py-14 bg-white/60 rounded-2xl border border-dashed border-[#DDD7CD] text-neutral-500 font-sans font-light text-[14px]">
                  {slotNotice}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {visibleSlots.map((slot) => {
                      return (
                        <Button variant="unstyled" size="auto"
                          key={slot.start}
                          onClick={() => {
                            setJustAdded(false);
                            setSelectedTimeSlot(slot.start);
                            setValidationError("");
                          }}
                          className={`py-2.5 px-2 rounded-md border text-[13px] font-sans font-medium transition-all text-center cursor-pointer ${
                            selectedTimeSlot === slot.start
                              ? "bg-white text-[#01652f] border-[#01652f] font-bold shadow-sm"
                              : "bg-white text-neutral-800 border-[#DDD7CD] hover:bg-neutral-50"
                          }`}
                        >
                          {slot.start}
                        </Button>
                      );
                    })}
                  </div>

                  {/* Number of guests (pax). The API doesn't expose remaining capacity, so we just send it. */}
                  <div className="flex items-center justify-between gap-4 bg-white rounded-[16px] border border-[#E0D9CD] px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Users className="w-5 h-5 text-[#01652f]" />
                      <div>
                        <p className="text-[14px] font-semibold text-neutral-800">Guests</p>
                        <p className="text-[12px] text-neutral-500">Number of people for this service</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 select-none">
                      <Button variant="unstyled" size="auto"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        disabled={quantity <= 1}
                        aria-label="Fewer guests"
                        className="w-9 h-9 rounded-full border border-[#DDD7CD] bg-white flex items-center justify-center text-neutral-700 hover:bg-neutral-50 transition cursor-pointer disabled:opacity-40 disabled:cursor-default"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-6 text-center text-[15px] sm:text-[16px] font-bold text-neutral-900" aria-live="polite">
                        {quantity}
                      </span>
                      <Button variant="unstyled" size="auto"
                        onClick={() => setQuantity((q) => Math.min(MAX_GUESTS, q + 1))}
                        disabled={quantity >= MAX_GUESTS}
                        aria-label="More guests"
                        className="w-9 h-9 rounded-full border border-[#DDD7CD] bg-white flex items-center justify-center text-neutral-700 hover:bg-neutral-50 transition cursor-pointer disabled:opacity-40 disabled:cursor-default"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {validationError && (
                    <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                      ⚠️ {validationError}
                    </p>
                  )}

                  <Button variant="unstyled" size="auto"
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-xs font-bold uppercase tracking-widest py-3.5 rounded-lg shadow-md transition-all active:scale-[0.98] cursor-pointer flex justify-center items-center gap-2 h-12 font-lato"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {isAdding ? "Adding to cart..." : `Add to Cart · Rs ${selectedPrice * quantity}`}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
