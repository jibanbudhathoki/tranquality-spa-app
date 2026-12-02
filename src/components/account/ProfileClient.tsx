'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Calendar, Award, Gift, LogOut, Mail, Phone, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import ProfileForm from '@/components/account/ProfileForm';
import PointsCard from '@/components/account/PointsCard';
import MembershipStatusCard from '@/components/account/MembershipStatusCard';
import ChangePasswordForm from '@/components/account/ChangePasswordForm';
import { useLogout, useSession } from '@/hooks/use-auth';
import { loginUrl } from '@/lib/utils';
import { UserSession } from '@/types/auth.types';

const QUICK_LINKS = [
  { href: '/account/bookings', label: 'My Bookings', icon: Calendar },
  { href: '/membership', label: 'Memberships', icon: Award },
  { href: '/gift-cards', label: 'Gift Wellness Cards', icon: Gift },
];

const CARD_CLASS = 'bg-white rounded-[32px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left';

function initials(user: UserSession): string {
  const letters = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  return letters || user.email.charAt(0).toUpperCase() || '?';
}

function ProfileSummaryCard({ user }: { user: UserSession }) {
  const router = useRouter();
  const { mutate: logout, isPending } = useLogout();

  return (
    <div className={`${CARD_CLASS} p-8 flex flex-col items-center text-center`}>
      <div className="w-24 h-24 rounded-full bg-[#01652f] text-white flex items-center justify-center font-lato text-[24px] sm:text-[32px] font-medium tracking-wide shadow-[0_10px_30px_rgba(1,101,47,0.25)] ring-4 ring-[#01652f]/10">
        {initials(user)}
      </div>
      <h2 className="mt-5 font-sans font-normal text-[20px] sm:text-[24px] text-[#1A1A1A] tracking-tight leading-tight">
        {user.fullName || 'Your Profile'}
      </h2>
      <div className="mt-3 space-y-1.5 text-[13px] text-[#556259] w-full">
        {user.email && (
          <p className="flex items-center justify-center gap-2 break-all">
            <Mail className="w-4 h-4 shrink-0 text-slate-400" />
            {user.email}
          </p>
        )}
        {user.phone && (
          <p className="flex items-center justify-center gap-2">
            <Phone className="w-4 h-4 shrink-0 text-slate-400" />
            {user.phone}
          </p>
        )}
      </div>

      <div className="w-full border-t border-[#F1EBE0] mt-6 pt-5">
        <MembershipStatusCard membership={user.membership} />
      </div>

      <div className="w-full border-t border-[#F1EBE0] mt-5 pt-5">
        <PointsCard />
      </div>

      <div className="w-full border-t border-[#F1EBE0] mt-5 pt-4 space-y-1">
        {QUICK_LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[13.5px] text-neutral-700 hover:bg-[#01652f]/5 hover:text-[#01652f] transition group"
          >
            <Icon className="w-4 h-4 text-neutral-400 group-hover:text-[#01652f]" />
            <span className="flex-1 text-left">{label}</span>
            <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-[#01652f]" />
          </Link>
        ))}
      </div>

      <Button
        variant="unstyled"
        size="auto"
        disabled={isPending}
        onClick={() => logout(undefined, { onSettled: () => router.push('/') })}
        className="mt-4 w-full flex items-center justify-center gap-2 h-[46px] rounded-[14px] border border-red-200 bg-red-50 text-red-600 text-[13.5px] font-semibold hover:bg-red-100 transition cursor-pointer disabled:opacity-60"
      >
        <LogOut className="w-4 h-4" />
        {isPending ? 'Logging out...' : 'Log Out'}
      </Button>
    </div>
  );
}

export function ProfilePageContent() {
  const router = useRouter();
  const { data: user, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !user) router.replace(loginUrl('/account/profile'));
  }, [isPending, user, router]);

  return (
    <AccountPageLayout id="profile-page-root">
      {!user ? (
        <div key="profile-loading" className="text-center text-xs font-bold text-neutral-500 py-14 sm:py-24">
          Loading your profile...
        </div>
      ) : (
        <motion.div
          key="profile-content"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-[1040px] grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start"
        >
          <ProfileSummaryCard user={user} />

          <div className="space-y-6 min-w-0">
            <div className={`${CARD_CLASS} p-8 sm:p-10`}>
              <div className="mb-8">
                <span className="text-xs uppercase font-bold tracking-widest text-amber-500 block mb-1">
                  My Account
                </span>
                <h1 className="font-sans font-normal text-[#1A1A1A] text-[22px] sm:text-[31px] tracking-tight leading-none">
                  Personal Details
                </h1>
                <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
                  Keep your details up to date so we can confirm your bookings.
                </p>
              </div>

              <ProfileForm user={user} />
            </div>

            <div className={`${CARD_CLASS} p-8 sm:p-10`}>
              <div className="mb-8">
                <span className="text-xs uppercase font-bold tracking-widest text-amber-500 block mb-1">Security</span>
                <h2 className="font-sans font-normal text-[#1A1A1A] text-[20px] sm:text-[24px] tracking-tight leading-none">
                  Change Password
                </h2>
              </div>
              <ChangePasswordForm />
            </div>
          </div>
        </motion.div>
      )}
    </AccountPageLayout>
  );
}
