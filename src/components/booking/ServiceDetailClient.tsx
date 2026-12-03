'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import ScheduleView from '@/components/booking/ScheduleView';
import BookingPageShell from '@/components/booking/BookingPageShell';
import { useSession } from '@/hooks/use-auth';
import { loginUrl } from '@/lib/utils';
import { Service, ServiceOption } from '@/types/service.types';

interface ServiceDetailPageContentProps {
  service: Service;
  option: ServiceOption; // the duration in the URL, e.g. /booking/1 = Balinese 90 min
}

// A service's own page: choose branch, date, time and guests, then add it to the cart
export function ServiceDetailPageContent({ service, option }: ServiceDetailPageContentProps) {
  const router = useRouter();
  const { data: user, isPending: isSessionLoading } = useSession();
  const loginRedirect = loginUrl(`/booking/${option.id}`);

  // The page already redirects guests server-side; this catches an expired session cookie (session returns null)
  useEffect(() => {
    if (!isSessionLoading && user === null) router.replace(loginRedirect);
  }, [isSessionLoading, user, router, loginRedirect]);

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
          // Only a confirmed logged-out session (null) goes to login. While the session is still loading or
          // failed to load (undefined), the server has already checked the cookie, and the cart API rejects
          // a missing one, so don't bounce a logged-in member to the login page.
          if (user !== null) return true;
          router.push(loginRedirect);
          return false;
        }}
      />
    </BookingPageShell>
  );
}
