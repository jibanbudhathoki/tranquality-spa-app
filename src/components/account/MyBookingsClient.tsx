'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { format, formatDistanceToNowStrict, isBefore, isToday, isTomorrow, parse, parseISO } from 'date-fns';
import { CalendarDays, CheckCircle2, Clock, Hourglass, MapPin, ShoppingBag, Sparkles, Users } from 'lucide-react';
import OutletLogo from '@/components/common/OutletLogo';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import BookingDateFilter, {
  ALL_DATES,
  DateFilter,
  isFiltering,
  matchesDateFilter,
} from '@/components/account/BookingDateFilter';
import { Button } from '@/components/ui/Button';
import { SERVICE_FALLBACK_IMAGE } from '@/components/booking/ServiceCard';
import { useSession } from '@/hooks/use-auth';
import { useAppointmentHistory, usePendingCarts, useUpcomingAppointments } from '@/hooks/use-my-bookings';
import { getApiErrorMessage } from '@/api/client';
import { cn, formatDuration, loginUrl } from '@/lib/utils';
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
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold ${className}`}
    >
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
          <p className="flex items-center gap-2.5 text-[15px] sm:text-[16px] font-semibold text-neutral-900">
            <OutletLogo outlet={booking.outlet} size="xs" />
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
              <Image
                src={item.image ?? SERVICE_FALLBACK_IMAGE}
                alt={item.title}
                fill
                sizes="56px"
                className="object-cover"
              />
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
        <span className="text-[15px] sm:text-[17px] font-bold text-[#01652f]">Rs {booking.total}</span>
      </div>
    </div>
  );
}

function AppointmentCard({
  appointment,
  showDate = true,
  past = false,
}: {
  appointment: Appointment;
  showDate?: boolean;
  past?: boolean;
}) {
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
          <p className="text-[14px] sm:text-[15px] font-semibold text-neutral-900 truncate">{appointment.title}</p>
          {/* The Past tab already says these are past, so only upcoming ones get a badge */}
          {!past && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold bg-[#01652f]/5 text-[#01652f] border-[#01652f]/20 shrink-0">
              <CheckCircle2 className="size-3.5" />
              Confirmed
            </span>
          )}
        </div>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-neutral-600">
          {showDate && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-[#01652f]" />
              {format(parseISO(appointment.date), 'EEE, d MMMM yyyy')}
            </span>
          )}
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

// "06:00 AM" on its date, for "in 3 hours"
function appointmentStart(appointment: Appointment): Date {
  return parse(appointment.time, 'hh:mm a', parseISO(appointment.date));
}

function dayLabel(date: string): string {
  const day = parseISO(date);
  if (isToday(day)) return `Today · ${format(day, 'EEE, d MMMM')}`;
  if (isTomorrow(day)) return `Tomorrow · ${format(day, 'EEE, d MMMM')}`;
  return format(day, 'EEEE, d MMMM yyyy');
}

// The soonest appointment that hasn't started, highlighted above the list
function NextAppointmentCard({ appointment }: { appointment: Appointment }) {
  const start = appointmentStart(appointment);
  const startsIn = Number.isNaN(start.getTime()) ? null : formatDistanceToNowStrict(start, { addSuffix: true });

  return (
    <div className="rounded-[28px] bg-[#01652f] text-white p-5 sm:p-6 shadow-[0_24px_64px_rgba(1,101,47,0.25)] text-left flex items-center gap-4 sm:gap-5">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-[16px] overflow-hidden shrink-0 bg-white/10">
        <Image
          src={appointment.image ?? SERVICE_FALLBACK_IMAGE}
          alt={appointment.title}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/75">
          <Sparkles className="size-3.5" />
          Next appointment{startsIn && ` · ${startsIn}`}
        </p>
        <p className="mt-1 text-[16px] sm:text-[20px] font-semibold truncate">{appointment.title}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-white/85">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5" />
            {format(parseISO(appointment.date), 'EEE, d MMMM')} at {appointment.time}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            {appointment.outlet.name}
          </span>
        </p>
      </div>
    </div>
  );
}

type BookingsTab = 'upcoming' | 'pending' | 'past';

function TabButton({
  active,
  count,
  onClick,
  children,
}: {
  active: boolean;
  count?: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="unstyled"
      size="auto"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'relative flex-1 h-11 rounded-full text-[13.5px] font-semibold transition cursor-pointer select-none inline-flex items-center justify-center gap-2',
        active ? 'text-white' : 'text-neutral-600 hover:text-neutral-900',
      )}
    >
      {active && (
        <motion.span layoutId="bookingsTab" className="absolute inset-0 rounded-full bg-[#01652f] shadow-sm" />
      )}
      <span className="relative">{children}</span>
      {count !== undefined && (
        <span
          className={cn(
            'relative min-w-5 px-1.5 py-0.5 rounded-full text-[11px] font-bold',
            active ? 'bg-white/20 text-white' : 'bg-[#01652f]/10 text-[#01652f]',
          )}
        >
          {count}
        </span>
      )}
    </Button>
  );
}

function SectionMessage({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'muted' | 'error' }) {
  return (
    <p
      className={`${CARD_CLASS} px-6 py-6 sm:py-10 text-center text-[13px] ${tone === 'error' ? 'text-red-600' : 'text-neutral-500'}`}
    >
      {children}
    </p>
  );
}

function ClearFilterMessage({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <div className={`${CARD_CLASS} px-6 py-6 sm:py-10 text-center`}>
      <p className="text-[13px] text-neutral-500">{children}</p>
      <Button
        variant="unstyled"
        size="auto"
        onClick={onClear}
        className="mt-3 text-[12.5px] text-[#01652f] font-bold underline cursor-pointer"
      >
        Show all dates
      </Button>
    </div>
  );
}

export function MyBookingsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justConfirmed = searchParams.get('confirmed') === '1';
  const { data: user, isPending: isSessionLoading } = useSession();
  const appointmentsQuery = useUpcomingAppointments(Boolean(user));
  const pendingQuery = usePendingCarts(Boolean(user));
  const historyQuery = useAppointmentHistory(Boolean(user));

  // A just-confirmed cart is awaiting approval, so open that tab
  const [tab, setTab] = useState<BookingsTab>(
    justConfirmed || searchParams.get('tab') === 'pending'
      ? 'pending'
      : searchParams.get('tab') === 'past'
        ? 'past'
        : 'upcoming',
  );
  const [dateFilter, setDateFilter] = useState<DateFilter>(ALL_DATES);

  useEffect(() => {
    if (!isSessionLoading && !user) router.replace(loginUrl('/account/bookings'));
  }, [isSessionLoading, user, router]);

  const appointments = appointmentsQuery.data ?? [];
  const pending = pendingQuery.data ?? [];
  const history = historyQuery.data ?? [];
  const isLoaded = Boolean(user) && !appointmentsQuery.isPending && !pendingQuery.isPending && !historyQuery.isPending;
  const hasNothing =
    isLoaded &&
    !appointmentsQuery.error &&
    !pendingQuery.error &&
    !historyQuery.error &&
    appointments.length === 0 &&
    pending.length === 0 &&
    history.length === 0;

  const filtering = isFiltering(dateFilter);
  const shownAppointments = appointments.filter((a) => matchesDateFilter(a.date, dateFilter));
  const shownPending = pending.filter((b) => matchesDateFilter(b.date, dateFilter));

  // Appointments arrive soonest first; group them by day
  const appointmentDays = shownAppointments.reduce<{ date: string; items: Appointment[] }[]>((days, appointment) => {
    const last = days[days.length - 1];
    if (last?.date === appointment.date) last.items.push(appointment);
    else days.push({ date: appointment.date, items: [appointment] });
    return days;
  }, []);
  const now = new Date();
  const nextAppointment = appointments.find((a) => !isBefore(appointmentStart(a), now));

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
          <h1 className="font-sans font-normal text-[#1A1A1A] text-[24px] sm:text-[34px] tracking-tight leading-none">
            My Bookings
          </h1>
          <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
            Your upcoming appointments, bookings the spa is still reviewing, and past visits.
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
          <div className={`${CARD_CLASS} px-6 py-10 sm:py-16 text-center`}>
            <div className="w-14 h-14 rounded-full bg-[#F5F2EB] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6 text-neutral-400" />
            </div>
            <p className="mt-4 text-[14px] sm:text-[15px] font-medium text-neutral-800">No bookings yet</p>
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
            {/* Upcoming (approved) vs awaiting approval; counts follow the date filter */}
            <div
              role="tablist"
              aria-label="Bookings"
              className="flex gap-1 p-1 rounded-full bg-white border border-[#ECE5DB] shadow-xs"
            >
              <TabButton
                active={tab === 'upcoming'}
                count={shownAppointments.length}
                onClick={() => setTab('upcoming')}
              >
                Upcoming
              </TabButton>
              <TabButton active={tab === 'pending'} count={shownPending.length} onClick={() => setTab('pending')}>
                <span className="sm:hidden">Pending</span>
                <span className="hidden sm:inline">Awaiting Approval</span>
              </TabButton>
              <TabButton active={tab === 'past'} count={history.length} onClick={() => setTab('past')}>
                Past
              </TabButton>
            </div>

            {/* The date presets look ahead (today, next 7 days), so they only apply to upcoming and pending */}
            {tab !== 'past' && <BookingDateFilter value={dateFilter} onChange={setDateFilter} />}

            {tab === 'past' ? (
              <section role="tabpanel" aria-label="Past appointments" className="space-y-2.5">
                {historyQuery.error ? (
                  <SectionMessage tone="error">
                    {getApiErrorMessage(historyQuery.error, 'Could not load your past appointments. Please try again.')}
                  </SectionMessage>
                ) : history.length === 0 ? (
                  <SectionMessage>No past appointments yet.</SectionMessage>
                ) : (
                  history.map((appointment) => <AppointmentCard key={appointment.id} appointment={appointment} past />)
                )}
              </section>
            ) : tab === 'upcoming' ? (
              <section role="tabpanel" aria-label="Upcoming appointments" className="space-y-5">
                {appointmentsQuery.error ? (
                  <SectionMessage tone="error">
                    {getApiErrorMessage(appointmentsQuery.error, 'Could not load your appointments. Please try again.')}
                  </SectionMessage>
                ) : appointments.length === 0 ? (
                  <SectionMessage>
                    No upcoming appointments yet. They appear here once the spa approves a booking.
                    {pending.length > 0 && ` You have ${pending.length} awaiting approval.`}
                  </SectionMessage>
                ) : shownAppointments.length === 0 ? (
                  <ClearFilterMessage onClear={() => setDateFilter(ALL_DATES)}>
                    No appointments in these dates.
                  </ClearFilterMessage>
                ) : (
                  <>
                    {!filtering && nextAppointment && <NextAppointmentCard appointment={nextAppointment} />}
                    {appointmentDays.map((day) => (
                      <div key={day.date} className="space-y-2.5">
                        <h2 className="text-left text-[13px] font-bold uppercase tracking-widest text-[#556259] flex items-center gap-2">
                          <CalendarDays className="w-4 h-4 text-[#01652f]" />
                          {dayLabel(day.date)}
                          <span className="font-semibold normal-case tracking-normal text-neutral-400">
                            · {day.items.length} {day.items.length === 1 ? 'appointment' : 'appointments'}
                          </span>
                        </h2>
                        {day.items.map((appointment) => (
                          <AppointmentCard key={appointment.id} appointment={appointment} showDate={false} />
                        ))}
                      </div>
                    ))}
                  </>
                )}
              </section>
            ) : (
              <section role="tabpanel" aria-label="Awaiting approval" className="space-y-3">
                {pendingQuery.error ? (
                  <SectionMessage tone="error">
                    {getApiErrorMessage(pendingQuery.error, 'Could not load your bookings. Please try again.')}
                  </SectionMessage>
                ) : pending.length === 0 ? (
                  <SectionMessage>Nothing waiting for approval.</SectionMessage>
                ) : shownPending.length === 0 ? (
                  <ClearFilterMessage onClear={() => setDateFilter(ALL_DATES)}>
                    No bookings awaiting approval in these dates.
                  </ClearFilterMessage>
                ) : (
                  <>
                    <p className="text-left text-[12.5px] text-[#556259]">
                      The spa reviews each booking. Once approved it moves to Upcoming and you can pay.
                    </p>
                    {shownPending.map((booking) => (
                      <BookingCard key={booking.id} booking={booking} />
                    ))}
                  </>
                )}
              </section>
            )}
          </>
        )}
      </motion.div>
    </AccountPageLayout>
  );
}
