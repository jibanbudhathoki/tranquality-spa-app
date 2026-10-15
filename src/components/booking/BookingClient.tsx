'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CatalogView from '@/components/booking/CatalogView';
import BookingPageShell from '@/components/booking/BookingPageShell';
import { FILTER_CATEGORIES } from '@/data/booking.data';
import { Service, ServiceOption } from '@/types/service.types';

// Services list. Each service opens its own page at /booking/[serviceId].
export function BookingPageContent({ services }: { services: Service[] }) {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  // Selected option (duration) per card, keyed by service id
  const [selectedOptionIds, setSelectedOptionIds] = useState<Record<string, number>>({});

  // The API has no categories or per-branch services yet, so every category shows everything
  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <BookingPageShell id="booking-page-root">
      <CatalogView
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        filterCategories={FILTER_CATEGORIES}
        filteredServices={filteredServices}
        selectedOptionIds={selectedOptionIds}
        handleOptionChange={(serviceId, optionId) =>
          setSelectedOptionIds((prev) => ({ ...prev, [serviceId]: optionId }))
        }
        handleOpenBookingModal={(_service: Service, option: ServiceOption) => router.push(`/booking/${option.id}`)}
      />
    </BookingPageShell>
  );
}
