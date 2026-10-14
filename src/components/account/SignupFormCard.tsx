'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Mail, Phone, Lock, User } from 'lucide-react';
import Link from 'next/link';
import { signupSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useRegister } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';
import AccountSuccessCard from '@/components/account/AccountSuccessCard';
import AuthField from '@/components/account/AuthField';
import { getSafeRedirect } from '@/lib/utils';

export default function SignupFormCard() {
  const router = useRouter();
  const redirectParam = useSearchParams().get('redirect');
  const redirectTo = getSafeRedirect(redirectParam);
  const isBookingRedirect = redirectTo.startsWith('/booking') && Boolean(redirectParam);
  const { mutate: register, isPending: isSubmitting } = useRegister();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsed = signupSchema.safeParse({ firstName, lastName, email, phone, password, passwordConfirmation });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    register(parsed.data, {
      onSuccess: () => {
        setIsSuccess(true);
        setTimeout(() => router.push(redirectTo), 1500);
      },
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not create your account. Please try again.')),
    });
  };

  if (isSuccess) {
    return (
      <AccountSuccessCard
        motionKey="signup-success"
        title="Account Created"
        description="Welcome to the Tranquility family! Setting up your luxury portal dashboard..."
        id="signup-success-feedback"
      />
    );
  }

  return (
    <motion.div
      key="signup-card-form"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-[32px] p-10 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left"
      id="signup-form-card"
    >
      <div className="text-center mb-8">
        <h1 className="font-sans font-normal text-[#1A1A1A] text-[31px] tracking-tight leading-none">
          Create Your Account
        </h1>
        <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
          {isBookingRedirect
            ? 'Create an account to continue your booking.'
            : 'Experience the ultimate in relaxation and luxury.'}
        </p>
      </div>

      <form onSubmit={handleSignupSubmit} className="space-y-5" id="signup-form">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AuthField
            id="signup-first-name"
            label="First Name"
            icon={User}
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <AuthField
            id="signup-last-name"
            label="Last Name"
            icon={User}
            autoComplete="family-name"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <AuthField
          id="signup-email"
          label="Email Address"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthField
          id="signup-phone"
          label="Phone Number"
          icon={Phone}
          type="tel"
          autoComplete="tel"
          placeholder="Enter your 10-digit phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <AuthField
          id="signup-password"
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          placeholder="Min. 8 chars, mixed case, number & symbol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <AuthField
          id="signup-password-confirmation"
          label="Confirm Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
        />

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
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </div>
      </form>

      <div className="text-center mt-6 text-[13px] text-neutral-600">
        Already have an account?{' '}
        <Link
          href={redirectParam ? `/account/login?redirect=${encodeURIComponent(redirectTo)}` : '/account/login'}
          className="font-semibold text-[#01652f] hover:underline"
        >
          Log in
        </Link>
      </div>
    </motion.div>
  );
}
