'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Phone, Lock } from 'lucide-react';
import Link from 'next/link';
import { loginSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useLogin } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';
import AccountSuccessCard from '@/components/account/AccountSuccessCard';
import AuthField from '@/components/account/AuthField';
import { getSafeRedirect } from '@/lib/utils';

export default function LoginFormCard() {
  const router = useRouter();
  const redirectParam = useSearchParams().get('redirect');
  const redirectTo = getSafeRedirect(redirectParam);
  const isBookingRedirect = redirectTo.startsWith('/booking') && Boolean(redirectParam);
  const { mutate: login, isPending: isSubmitting } = useLogin();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsed = loginSchema.safeParse({ phone, password });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    login(parsed.data, {
      onSuccess: () => {
        setIsSuccess(true);
        setTimeout(() => router.push(redirectTo), 1500);
      },
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not log in. Please try again.')),
    });
  };

  if (isSuccess) {
    return (
      <AccountSuccessCard
        motionKey="login-success"
        title="Welcome Back"
        description="Signed in successfully. Launching your Tranquility experience..."
        id="login-success"
      />
    );
  }

  return (
    <motion.div
      key="login-card-form"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-[32px] p-6 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left"
      id="login-form-card"
    >
      <div className="text-center mb-8">
        <h1 className="font-sans font-normal text-[#1A1A1A] text-[24px] sm:text-[31px] tracking-tight leading-none">
          Welcome Back
        </h1>
        <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
          {isBookingRedirect
            ? 'Please log in to continue your booking.'
            : 'Log in to manage your bookings and memberships.'}
        </p>
      </div>

      <form onSubmit={handleLoginSubmit} className="space-y-5" id="login-form">
        <AuthField
          id="login-phone"
          isRequired
          label="Phone Number"
          icon={Phone}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Enter your 10-digit phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <AuthField
          id="login-password"
          isRequired
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="text-right -mt-2">
          <Link href="/account/forgot-password" className="text-[12.5px] font-semibold text-[#01652f] hover:underline">
            Forgot password?
          </Link>
        </div>

        {errorMsg && (
          <p className="text-xs text-red-600 font-medium pt-1">
            {errorMsg}
          </p>
        )}

        <div className="pt-2">
          <Button variant="unstyled" size="auto"
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[15px] font-semibold py-3.5 h-[54px] rounded-[16px] transition duration-250 cursor-pointer shadow-md active:scale-95 flex items-center justify-center text-center"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>

      <div className="text-center mt-6 text-[13px] text-neutral-600">
        Don&apos;t have an account?{' '}
        <Link
          href={redirectParam ? `/account/signup?redirect=${encodeURIComponent(redirectTo)}` : '/account/signup'}
          className="font-semibold text-[#01652f] hover:underline"
        >
          Register
        </Link>
      </div>
    </motion.div>
  );
}
