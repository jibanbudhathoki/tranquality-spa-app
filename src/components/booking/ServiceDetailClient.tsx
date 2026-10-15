'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import ScheduleView from '@/components/booking/ScheduleView';
import BookingPageShell from '@/components/booking/BookingPageShell';
import { useSpa } from '@/providers/spa-provider';
import { loginUrl } from '@/lib/utils';
import { Service, ServiceOption } from '@/types/service.types';

interface ServiceDetailPageContentProps {
  service: Service;
  option: ServiceOption; // the duration in the URL, e.g. /booking/1 = Balinese 90 min
}

// A service's own page: choose branch, date, time and guests, then add it to the cart
export function ServiceDetailPageContent({ service, option }: ServiceDetailPageContentProps) {
  const router = useRouter();
  const { user } = useSpa();

  const [activeTab, setActiveTab] = useState<'benefits' | 'expect'>('benefits');
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [validationError, setValidationError] = useState('');

  return (
    <BookingPageShell id="service-detail-root">
      <ScheduleView
        selectedService={service}
        selectedDur={option.duration}
        selectedPrice={option.price}
        serviceOptionId={option.id}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTimeSlot={selectedTimeSlot}
        setSelectedTimeSlot={setSelectedTimeSlot}
        validationError={validationError}
        setValidationError={setValidationError}
        ensureLoggedIn={() => {
          if (user) return true;
          router.push(loginUrl(`/booking/${option.id}`));
          return false;
        }}
      />
    </BookingPageShell>
  );
}
