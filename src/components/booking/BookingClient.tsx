'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { useSpa } from '@/providers/spa-provider';
import { AnimatePresence } from 'motion/react';
import CatalogView from '@/components/booking/CatalogView';
import ScheduleView from '@/components/booking/ScheduleView';
import CheckoutView from '@/components/booking/CheckoutView';
import ScheduleModal from '@/components/booking/ScheduleModal';
import SuccessModal from '@/components/booking/SuccessModal';
import { FILTER_CATEGORIES } from '@/data/booking.data';
import { Service, ServiceOption } from '@/types/service.types';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { validateBookingPayload } from '@/services/booking.service';
import { Container } from '@/components/ui/Container';
import { formatDuration, loginUrl } from '@/lib/utils';
import { useSession } from '@/hooks/use-auth';
import { format, parseISO } from 'date-fns';

export function BookingPageContent({ services }: { services: Service[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentLocation, user, addBooking } = useSpa();
  const { isPending: isSessionLoading } = useSession();

  // Booking needs a logged-in customer; send guests to login and back to this service afterwards
  const redirectToLogin = (serviceOptionId?: number) => {
    router.push(loginUrl(serviceOptionId ? `/booking?serviceId=${serviceOptionId}` : '/booking'));
  };

  // Unified dynamic view state: 'catalog' | 'schedule' | 'details'
  const [bookingStep, setBookingStep] = useState<'catalog' | 'schedule' | 'details'>('catalog');

  // Schedule page interactive states
  const [activeTab, setActiveTab] = useState<'benefits' | 'expect'>('benefits');

  // Interactive search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Selected option (duration) per card, keyed by service id
  const [selectedOptionIds, setSelectedOptionIds] = useState<Record<string, number>>({});

  // Active reservation values
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedOption, setSelectedOption] = useState<ServiceOption | null>(null);
  const selectedDur = selectedOption?.duration ?? 0;

  // Scheduler input modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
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

  // ?serviceId= is an API service id; open the schedule step for it (after login)
  useEffect(() => {
    const urlServiceId = Number(searchParams?.get('serviceId'));
    if (!urlServiceId || isSessionLoading) return;
    if (!user) {
      router.replace(loginUrl(`/booking?serviceId=${urlServiceId}`));
      return;
    }
    for (const service of services) {
      const option = service.options.find(o => o.id === urlServiceId);
      if (option) {
        setSelectedService(service);
        setSelectedOption(option);
        setBookingStep('schedule');
        return;
      }
    }
  }, [searchParams, services, isSessionLoading, user, router]);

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

  // The API has no categories or per-branch services yet, so every category and branch shows everything
  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle change in duration pill selection inside a card
  const handleOptionChange = (serviceId: string, optionId: number) => {
    setSelectedOptionIds(prev => ({
      ...prev,
      [serviceId]: optionId
    }));
  };

  // Open scheduler detailed layout
  const handleOpenBookingModal = (service: Service, option: ServiceOption) => {
    if (!user) {
      redirectToLogin(option.id);
      return;
    }
    setSelectedService(service);
    setSelectedOption(option);
    setSelectedTimeSlot('');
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
  const basePrice = selectedOption?.price ?? 0;
  const couponDiscountAmount = Math.round(basePrice * (couponDiscountPercent / 100));
  const netServicePrice = basePrice - couponDiscountAmount;
  const taxAmount = netServicePrice * 0.13; // 13% VAT matching Screenshot 3
  const totalAmount = netServicePrice + taxAmount;

  // yyyy-MM-dd -> "Wednesday, October 15, 2026"
  const formatSelectedDate = (isoDate: string) => format(parseISO(isoDate), 'EEEE, MMMM d, yyyy');

  // Confirm final booking & payment (Screenshot 3 "Make Payment" action)
  const handleMakePayment = () => {
    if (!selectedService || !selectedOption) return;

    const chosenLocationObj = currentLocation;
    if (!chosenLocationObj) return;
    const dateFormattedString = formatSelectedDate(selectedDate);

    const freshBooking = addBooking({
      fullName,
      email,
      phone,
      locationId: chosenLocationObj.id,
      locationName: chosenLocationObj.name,
      serviceId: String(selectedOption.id),
      serviceTitle: [selectedService.title, formatDuration(selectedDur)].filter(Boolean).join(' '),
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
      reason: `Treatment Reservation: ${[selectedService.title, formatDuration(selectedDur)].filter(Boolean).join(' ')}`
    });
    router.push(`/payment?${queryParams.toString()}`);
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
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              filterCategories={FILTER_CATEGORIES}
              filteredServices={filteredServices}
              selectedOptionIds={selectedOptionIds}
              handleOptionChange={handleOptionChange}
              handleOpenBookingModal={handleOpenBookingModal}
            />
          ) : bookingStep === 'schedule' ? (
            
            <ScheduleView
              selectedService={selectedService}
              selectedDur={selectedDur}
              selectedPrice={basePrice}
              serviceOptionId={selectedOption?.id}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTimeSlot={selectedTimeSlot}
              setSelectedTimeSlot={setSelectedTimeSlot}
              validationError={validationError}
              setValidationError={setValidationError}
              setBookingStep={setBookingStep}
              ensureLoggedIn={() => {
                if (user) return true;
                redirectToLogin(selectedOption?.id);
                return false;
              }}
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
