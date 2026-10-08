'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { useSpa } from '@/providers/spa-provider';
import { SPA_OUTLETS } from '@/data/spa.data';
import { AnimatePresence } from 'motion/react';
import CatalogView from '@/components/booking/CatalogView';
import ScheduleView from '@/components/booking/ScheduleView';
import CheckoutView from '@/components/booking/CheckoutView';
import ScheduleModal from '@/components/booking/ScheduleModal';
import SuccessModal from '@/components/booking/SuccessModal';
import { SPA_CATALOG_SERVICES,
  FILTER_CATEGORIES, 
  TIME_SLOTS } from '@/data/booking.data';
import { ServiceCardData } from '@/types/booking.types';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { validateBookingPayload } from '@/services/booking.service';
import { Container } from '@/components/ui/Container';

export function BookingPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentLocation, user, addBooking } = useSpa();

  // Unified dynamic view state: 'catalog' | 'schedule' | 'details'
  const [bookingStep, setBookingStep] = useState<'catalog' | 'schedule' | 'details'>('schedule');

  // Schedule page interactive states
  const [activeTab, setActiveTab] = useState<'benefits' | 'expect'>('benefits');
  const [selectedDateNum, setSelectedDateNum] = useState<number>(11);
  const [currentYearMonth, setCurrentYearMonth] = useState('March 2026');

  // Interactive search & filter state
  const [activeLocation, setActiveLocation] = useState('soaltee');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Selected durations per card (defaults to 90 min to match Screenshot 1 which features "Rs 6150")
  const [selectedDurations, setSelectedDurations] = useState<Record<string, 60 | 90 | 120>>({});

  // Active reservation values
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(SPA_CATALOG_SERVICES[0]);
  const [selectedDur, setSelectedDur] = useState<number>(60);

  // Scheduler input modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('Wednesday, March 11, 2026');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [fullName, setFullName] = useState(user?.fullName || 'Pragya Manandhar');
  const [email, setEmail] = useState(user?.email || 'pragya.spa@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '9841234567');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  // Checkout page interactive states (Screenshot 3)
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [latestBookingId, setLatestBookingId] = useState('');

  // Handle happy hour or member preset URL
  useEffect(() => {
    const urlService = searchParams?.get('serviceId');
    if (urlService) {
      const match = SPA_CATALOG_SERVICES.find(s => s.id === urlService);
      if (match) {
        setSelectedService(match);
        setSelectedDur(match.basePrice90 ? 90 : 60);
      }
    }
  }, [searchParams]);

  // Sync user details if logged in
  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setEmail(user.email);
      setPhone(user.phone);
    }
  }, [user]);

  // Available dates for reservation (e.g., dynamic next 7 days in formatting)
  const availableDates: { value: string; label: string; dayName: string; fullString: string }[] = [];
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const valueStr = d.toISOString().split('T')[0];
    const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : daysOfWeek[d.getDay()].substring(0, 3);
    const label = `${d.getDate()} ${months[d.getMonth()]}`;
    const fullString = `${daysOfWeek[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
    availableDates.push({ value: valueStr, label, dayName, fullString });
  }

  // Filter local standard catalog of services based on UI selection
  const filteredServices = SPA_CATALOG_SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle change in duration pill selection inside a card
  const handleDurationChange = (serviceId: string, dur: 60 | 90 | 120) => {
    setSelectedDurations(prev => ({
      ...prev,
      [serviceId]: dur
    }));
  };

  // Open scheduler detailed layout
  const handleOpenBookingModal = (service: ServiceCardData, dur: number) => {
    setSelectedService(service);
    setSelectedDur(dur);
    setValidationError('');
    setBookingStep('schedule');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const validateBooking = () => {
    try {
      validateBookingPayload({ fullName, phone, email });
      setValidationError('');
      return true;
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : 'Please check the form fields.');
      return false;
    }
  };

  // Proceed from scheduling dialog modal to checkout summary screen
  const handleProceedToSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateBooking()) {
      return;
    }
    setIsModalOpen(false);
    setBookingStep('details');
  };

  const handleProceedToSummaryFromSchedule = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validateBooking()) {
      return;
    }
    setBookingStep('details');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Process Coupon activation
  const handleApplyCoupon = () => {
    setCouponError('');
    const code = couponCode.toUpperCase().trim();
    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    if (code === 'SPA15' || code === 'WELCOME10' || code === 'LOYALTY45' || code === 'TRANQUILITY') {
      const discount = code === 'LOYALTY45' ? 45 : code === 'SPA15' ? 15 : 10;
      setCouponDiscountPercent(discount);
    } else {
      setCouponError('Invalid coupon code. Try WELCOME10 for 10% off.');
      setCouponDiscountPercent(0);
    }
  };

  // Pricing calculations
  const getSelectedBasePrice = () => {
    if (!selectedService) return 0;
    const durVal = selectedDur;
    if (durVal === 60) return selectedService.basePrice60;
    if (durVal === 120) return selectedService.basePrice120;
    return selectedService.basePrice90; // default 90 min
  };

  const basePrice = getSelectedBasePrice();
  const couponDiscountAmount = Math.round(basePrice * (couponDiscountPercent / 100));
  const netServicePrice = basePrice - couponDiscountAmount;
  const taxAmount = netServicePrice * 0.13; // 13% VAT matching Screenshot 3
  const totalAmount = netServicePrice + taxAmount;

  // Confirm final booking & payment (Screenshot 3 "Make Payment" action)
  const handleMakePayment = () => {
    if (!selectedService) return;

    const chosenLocationObj = SPA_OUTLETS.find(o => o.id === activeLocation) || SPA_OUTLETS[0];
    const dateObj = availableDates.find(d => d.value === selectedDate);
    const dateFormattedString = dateObj ? dateObj.fullString : selectedDate;

    const freshBooking = addBooking({
      fullName,
      email,
      phone,
      locationId: chosenLocationObj.id,
      locationName: chosenLocationObj.name,
      serviceId: selectedService.id,
      serviceTitle: `${selectedService.title} ${selectedDur} Mins`,
      servicePrice: parseFloat(totalAmount.toFixed(2)),
      date: dateFormattedString,
      timeSlot: selectedTimeSlot,
      notes: notes || 'Special request handled.'
    });

    const queryParams = new URLSearchParams({
      name: fullName,
      email: email,
      phone: phone,
      amount: totalAmount.toFixed(2),
      reason: `Treatment Reservation: ${selectedService.title} (${selectedDur} mins)`
    });
    router.push(`/payment?${queryParams.toString()}`);
  };

  // Format dynamic dates beautifully
  const formatSelectedDate = (dateValString: string) => {
    const match = availableDates.find(d => d.value === dateValString);
    if (match) return match.fullString;
    return dateValString;
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-neutral-800 flex flex-col font-sans relative overflow-hidden" id="booking-page-root">
      
      {/* Soft elegant warm ambient glows to mirror background bokeh spots in the design */}
      <div className="absolute top-[10%] left-[-22%] w-[650px] h-[650px] bg-[#FFFFFF] rounded-full opacity-70 blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[50%] right-[-18%] w-[700px] h-[700px] bg-[#FFFFFF] rounded-full opacity-65 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[5%] left-[5%] w-[550px] h-[550px] bg-[#FFFFFF] rounded-full opacity-75 blur-[115px] pointer-events-none z-0" />

      {/* Navbar Header */}
      <Header />

      <Container className="py-10 flex-grow relative z-10 w-full" id="booking-main-container">
        
        <AnimatePresence mode="wait">
          {bookingStep === 'catalog' ? (
            
            <CatalogView
              activeLocation={activeLocation}
              setActiveLocation={setActiveLocation}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              filterCategories={FILTER_CATEGORIES}
              filteredServices={filteredServices}
              selectedDurations={selectedDurations}
              handleDurationChange={handleDurationChange}
              handleOpenBookingModal={handleOpenBookingModal}
            />
          ) : bookingStep === 'schedule' ? (
            
            <ScheduleView
              selectedService={selectedService}
              selectedDur={selectedDur}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedDateNum={selectedDateNum}
              setSelectedDateNum={setSelectedDateNum}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              currentYearMonth={currentYearMonth}
              setCurrentYearMonth={setCurrentYearMonth}
              selectedTimeSlot={selectedTimeSlot}
              setSelectedTimeSlot={setSelectedTimeSlot}
              fullName={fullName}
              setFullName={setFullName}
              phone={phone}
              setPhone={setPhone}
              email={email}
              setEmail={setEmail}
              notes={notes}
              setNotes={setNotes}
              validationError={validationError}
              setValidationError={setValidationError}
              setBookingStep={setBookingStep}
              handleProceedToSummaryFromSchedule={handleProceedToSummaryFromSchedule}
            />
          ) : (
            
            <CheckoutView
              selectedService={selectedService}
              selectedDur={selectedDur}
              selectedTimeSlot={selectedTimeSlot}
              formatSelectedDate={formatSelectedDate}
              selectedDate={selectedDate}
              couponCode={couponCode}
              setCouponCode={setCouponCode}
              couponError={couponError}
              couponDiscountPercent={couponDiscountPercent}
              handleApplyCoupon={handleApplyCoupon}
              netServicePrice={netServicePrice}
              taxAmount={taxAmount}
              totalAmount={totalAmount}
              handleMakePayment={handleMakePayment}
              setBookingStep={setBookingStep}
            />
          )}
        </AnimatePresence>

      </Container>

      {/* FOOTER COMPONENT */}
      <Footer />

      {/* SCHEDULER POPUP DIALOG MODAL (WIZARD OVERLAY) */}
      <ScheduleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedService={selectedService}
        selectedDur={selectedDur}
        availableDates={availableDates}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTimeSlot={selectedTimeSlot}
        setSelectedTimeSlot={setSelectedTimeSlot}
        fullName={fullName}
        setFullName={setFullName}
        phone={phone}
        setPhone={setPhone}
        email={email}
        setEmail={setEmail}
        notes={notes}
        setNotes={setNotes}
        validationError={validationError}
        handleProceedToSummary={handleProceedToSummary}
      />

      {/* FINAL PAYMENT COMPLETED SUCCESS STATUS MODAL */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        latestBookingId={latestBookingId}
      />

    </div>
  );
}
