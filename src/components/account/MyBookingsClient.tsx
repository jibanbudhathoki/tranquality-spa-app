'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { format, parseISO } from 'date-fns';
import { CalendarDays, CheckCircle2, Clock, Hourglass, MapPin, ShoppingBag, Users } from 'lucide-react';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import { SERVICE_FALLBACK_IMAGE } from '@/components/booking/ServiceCard';
import { useSession } from '@/hooks/use-auth';
import { usePendingCarts, useUpcomingAppointments } from '@/hooks/use-my-bookings';
import { getApiErrorMessage } from '@/api/client';
import { formatDuration, loginUrl } from '@/lib/utils';
import { Cart } from '@/types/cart.types';
import { Appointment } from '@/types/appointment.types';

const CARD_CLASS = 'bg-white rounded-[28px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left';

// Cart status codes from the Appointment Service. Only 1 has been seen so far.
const STATUS: Record<number, { label: string; className: string }> = {
  0: { label: 'In cart', className: 'bg-neutral-100 text-neutral-700 border-neutral-200' },
  1: { label: 'Awaiting approval', className: 'bg-amber-50 text-amber-800 border-amber-200' },
};

function StatusBadge({ status }: { status: number }) {
  const { label, className } = STATUS[status] ?? {
    label: `Status ${status}`,
    className: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold ${className}`}>
      {status === 1 && <Hourglass className="size-3.5" />}
      {label}
    </span>
  );
}

function BookingCard({ booking }: { booking: Cart }) {
  return (
    <div className={`${CARD_CLASS} overflow-hidden`}>
      {/* Branch, date and status */}
      <div className="px-6 sm:px-7 py-5 border-b border-[#F1EBE0] flex flex-col sm:flex-row sm:items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="flex items-center gap-2 text-[16px] font-semibold text-neutral-900">
            <MapPin className="w-4 h-4 shrink-0 text-[#01652f]" />
            <span className="truncate">{booking.outlet.name}</span>
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-neutral-500">
            {booking.date && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" />
                {format(parseISO(booking.date), 'EEEE, d MMMM yyyy')}
              </span>
            )}
            {booking.createdAt && <span>Booked {format(parseISO(booking.createdAt), 'd MMM yyyy, h:mm a')}</span>}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Services */}
      <div className="px-4 sm:px-5 py-3 divide-y divide-[#F5F2EB]">
        {booking.items.map((item, index) => (
          <div key={`${item.id}-${index}`} className="flex items-center gap-4 px-2 py-3">
            <div className="relative w-14 h-14 rounded-[12px] overflow-hidden shrink-0 bg-neutral-100">
              <Image src={item.image ?? SERVICE_FALLBACK_IMAGE} alt={item.title} fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold text-neutral-900 truncate">{item.title}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] text-neutral-500">
                {item.time && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {item.time}
                  </span>
                )}
                {item.duration > 0 && <span>{formatDuration(item.duration)}</span>}
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {item.quantity} {item.quantity === 1 ? 'guest' : 'guests'}
                </span>
              </p>
            </div>
            <p className="text-[14px] font-bold text-neutral-900 whitespace-nowrap">Rs {item.total}</p>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="px-6 sm:px-7 py-4 bg-[#FBF9F5] border-t border-[#F1EBE0] flex items-center justify-between">
        <span className="text-[13px] text-neutral-600">Total</span>
        <span className="text-[17px] font-bold text-[#01652f]">Rs {booking.total}</span>
      </div>
    </div>
  );
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  return (
    <div className={`${CARD_CLASS} p-4 sm:p-5 flex items-center gap-4`}>
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-[16px] overflow-hidden shrink-0 bg-neutral-100">
        <Image
          src={appointment.image ?? SERVICE_FALLBACK_IMAGE}
          alt={appointment.title}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[15px] font-semibold text-neutral-900 truncate">{appointment.title}</p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold bg-[#01652f]/5 text-[#01652f] border-[#01652f]/20 shrink-0">
            <CheckCircle2 className="size-3.5" />
            Confirmed
          </span>
        </div>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-neutral-600">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-[#01652f]" />
            {format(parseISO(appointment.date), 'EEE, d MMMM yyyy')}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#01652f]" />
            {appointment.time}
            {appointment.duration > 0 && ` · ${formatDuration(appointment.duration)}`}
          </span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-neutral-500">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{appointment.outlet.name}</span>
        </p>
      </div>
    </div>
  );
}

function SectionHeading({ title, count }: { title: string; count?: number }) {
  return (
    <h2 className="text-left text-[17px] font-semibold text-neutral-900 flex items-center gap-2">
      {title}
      {count !== undefined && count > 0 && (
        <span className="px-2 py-0.5 rounded-full bg-[#01652f]/10 text-[#01652f] text-[11.5px] font-bold">{count}</span>
      )}
    </h2>
  );
}

function SectionMessage({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'muted' | 'error' }) {
  return (
    <p className={`${CARD_CLASS} px-6 py-10 text-center text-[13px] ${tone === 'error' ? 'text-red-600' : 'text-neutral-500'}`}>
      {children}
    </p>
  );
}

export function MyBookingsPageContent() {
  const router = useRouter();
  const justConfirmed = useSearchParams().get('confirmed') === '1';
  const { data: user, isPending: isSessionLoading } = useSession();
  const appointmentsQuery = useUpcomingAppointments(Boolean(user));
  const pendingQuery = usePendingCarts(Boolean(user));

  useEffect(() => {
    if (!isSessionLoading && !user) router.replace(loginUrl('/account/bookings'));
  }, [isSessionLoading, user, router]);

  const appointments = appointmentsQuery.data ?? [];
  const pending = pendingQuery.data ?? [];
  const isLoaded = Boolean(user) && !appointmentsQuery.isPending && !pendingQuery.isPending;
  const hasNothing =
    isLoaded && !appointmentsQuery.error && !pendingQuery.error && appointments.length === 0 && pending.length === 0;

  return (
    <AccountPageLayout id="my-bookings-page-root">
      <motion.div
        key="my-bookings"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-[820px] space-y-6 self-start"
      >
        <div className="text-left">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-500 block mb-1">My Account</span>
          <h1 className="font-sans font-normal text-[#1A1A1A] text-[30px] sm:text-[34px] tracking-tight leading-none">
            My Bookings
          </h1>
          <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
            Your upcoming appointments, and bookings the spa is still reviewing.
          </p>
        </div>

        {justConfirmed && (
          <div className="flex items-start gap-3 rounded-[20px] bg-[#01652f]/5 border border-[#01652f]/20 px-5 py-4 text-left">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#01652f]" />
            <div>
              <p className="text-[14px] font-semibold text-[#01652f]">Booking confirmed</p>
              <p className="text-[12.5px] text-[#2F4A3A] mt-0.5">
                The spa will review it shortly. You&apos;ll be able to pay once it&apos;s approved.
              </p>
            </div>
          </div>
        )}

        {!isLoaded ? (
          <SectionMessage>Loading your bookings...</SectionMessage>
        ) : hasNothing ? (
          <div className={`${CARD_CLASS} px-6 py-16 text-center`}>
            <div className="w-14 h-14 rounded-full bg-[#F5F2EB] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6 text-neutral-400" />
            </div>
            <p className="mt-4 text-[15px] font-medium text-neutral-800">No bookings yet</p>
            <p className="mt-1 text-[12.5px] text-neutral-500">Add services to your cart and confirm to book.</p>
            <Link
              href="/booking"
              className="inline-block mt-5 h-[46px] leading-[46px] px-6 rounded-[14px] bg-[#01652f] hover:bg-[#014e24] text-white text-[14px] font-semibold transition"
            >
              Browse Services
            </Link>
          </div>
        ) : (
          <>
            {/* Approved by the spa */}
            <section className="space-y-3">
              <SectionHeading title="Upcoming Appointments" count={appointments.length} />
              {appointmentsQuery.error ? (
                <SectionMessage tone="error">
                  {getApiErrorMessage(appointmentsQuery.error, 'Could not load your appointments. Please try again.')}
                </SectionMessage>
              ) : appointments.length === 0 ? (
                <SectionMessage>No upcoming appointments yet. They appear here once the spa approves a booking.</SectionMessage>
              ) : (
                appointments.map((appointment) => <AppointmentCard key={appointment.id} appointment={appointment} />)
              )}
            </section>

            {/* Confirmed carts still waiting for staff */}
            <section className="space-y-3 pt-2">
              <SectionHeading title="Awaiting Approval" count={pending.length} />
              {pendingQuery.error ? (
                <SectionMessage tone="error">
                  {getApiErrorMessage(pendingQuery.error, 'Could not load your bookings. Please try again.')}
                </SectionMessage>
              ) : pending.length === 0 ? (
                <SectionMessage>Nothing waiting for approval.</SectionMessage>
              ) : (
                pending.map((booking) => <BookingCard key={booking.id} booking={booking} />)
              )}
            </section>
          </>
        )}
      </motion.div>
    </AccountPageLayout>
  );
}
