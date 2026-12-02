'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Mail, Phone, Lock, User, KeyRound, CalendarDays } from 'lucide-react';
import Link from 'next/link';
import { SignupSchema, signupSchema, verifySignupSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useRegister, useVerifyRegistration } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';
import AccountSuccessCard from '@/components/account/AccountSuccessCard';
import AuthField from '@/components/account/AuthField';
import { getSafeRedirect } from '@/lib/utils';
import { Gender } from '@/types/auth.types';

const GENDERS: { value: Gender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

export default function SignupFormCard() {
  const router = useRouter();
  const redirectParam = useSearchParams().get('redirect');
  const redirectTo = getSafeRedirect(redirectParam);
  const isBookingRedirect = redirectTo.startsWith('/booking') && Boolean(redirectParam);
  const { mutate: register, isPending: isSendingOtp } = useRegister();
  const { mutate: verifyRegistration, isPending: isVerifying } = useVerifyRegistration();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<Gender | undefined>();
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  // Set once IMS has texted the OTP; the details are kept to resend the code and to verify it
  const [pending, setPending] = useState<SignupSchema | null>(null);
  const [otp, setOtp] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsed = signupSchema.safeParse({
      firstName,
      lastName,
      email,
      phone,
      gender,
      dob: dob || undefined,
      password,
      passwordConfirmation,
    });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    register(parsed.data, {
      onSuccess: () => {
        setPending(parsed.data);
        setOtp('');
        setInfoMsg(`We sent a verification code to your phone (${parsed.data.phone}) or email (${parsed.data.email}).`);
      },
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not create your account. Please try again.')),
    });
  };

  const handleResendOtp = () => {
    if (!pending) return;
    setErrorMsg('');
    setInfoMsg('');
    register(pending, {
      onSuccess: () => setInfoMsg(`We sent a new code to ${pending.phone} or ${pending.email}.`),
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not resend the code. Please try again.')),
    });
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pending) return;
    setErrorMsg('');
    setInfoMsg('');

    const parsed = verifySignupSchema.safeParse({
      phone: pending.phone,
      email: pending.email,
      password: pending.password,
      otp,
    });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    verifyRegistration(parsed.data, {
      onSuccess: () => {
        setIsSuccess(true);
        setTimeout(() => router.push(redirectTo), 1500);
      },
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not verify the code. Please try again.')),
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
      className="bg-white rounded-[32px] p-6 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left"
      id="signup-form-card"
    >
      <div className="text-center mb-8">
        <h1 className="font-sans font-normal text-[#1A1A1A] text-[24px] sm:text-[31px] tracking-tight leading-none">
          Create Your Account
        </h1>
        <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
          {isBookingRedirect
            ? 'Create an account to continue your booking.'
            : 'Experience the ultimate in relaxation and luxury.'}
        </p>
      </div>

      {pending ? (
        <form onSubmit={handleOtpSubmit} className="space-y-5" id="signup-otp-form">
          <AuthField
            id="signup-otp"
            isRequired
            label="Verification Code"
            icon={KeyRound}
            type="text"
            autoComplete="one-time-code"
            placeholder="Enter the code from your SMS or email"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          {infoMsg && <p className="text-xs text-[#01652f] font-medium">{infoMsg}</p>}
          {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}

          <div className="pt-2">
            <Button variant="unstyled" size="auto"
              type="submit"
              disabled={isVerifying || isSendingOtp}
              className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[15px] font-semibold py-3.5 h-[54px] rounded-[16px] transition duration-250 cursor-pointer shadow-md active:scale-95 flex items-center justify-center text-center"
            >
              {isVerifying ? 'Verifying...' : 'Verify & Create Account'}
            </Button>
          </div>

          <div className="flex justify-between text-[12.5px]">
            <button
              type="button"
              onClick={() => {
                setPending(null);
                setErrorMsg('');
                setInfoMsg('');
              }}
              className="font-semibold text-neutral-600 hover:underline cursor-pointer"
            >
              Change details
            </button>
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={isSendingOtp || isVerifying}
              className="font-semibold text-[#01652f] hover:underline disabled:opacity-50 cursor-pointer"
            >
              {isSendingOtp ? 'Sending...' : 'Resend code'}
            </button>
          </div>
        </form>
      ) : (
      <form onSubmit={handleSignupSubmit} className="space-y-5" id="signup-form">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AuthField
            id="signup-first-name"
            isRequired
            label="First Name"
            icon={User}
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <AuthField
            id="signup-last-name"
            isRequired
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
          isRequired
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
          isRequired
          label="Phone Number"
          icon={Phone}
          type="tel"
          autoComplete="tel"
          placeholder="Enter your 10-digit phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-[13.5px] font-medium text-neutral-700 block">
              Gender <span className="font-normal text-neutral-400">(optional)</span>
            </span>
            <div className="flex gap-1.5 h-[54px] items-center" role="radiogroup" aria-label="Gender">
              {GENDERS.map((option) => {
                const isSelected = gender === option.value;
                return (
                  <Button
                    key={option.value}
                    variant="unstyled"
                    size="auto"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setGender(isSelected ? undefined : option.value)}
                    className={`flex-1 h-full rounded-[16px] text-[13px] font-medium transition cursor-pointer border ${
                      isSelected
                        ? 'bg-[#01652f] text-white border-[#01652f] shadow-sm'
                        : 'bg-[#F4F6F8] text-neutral-700 border-[#E2E8F0] hover:bg-white'
                    }`}
                  >
                    {option.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <AuthField
            id="signup-dob"
            label={
              <>
                Date of Birth <span className="font-normal text-neutral-400">(optional)</span>
              </>
            }
            icon={CalendarDays}
            type="date"
            autoComplete="bday"
            max={new Date().toISOString().slice(0, 10)}
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <AuthField
          id="signup-password"
          isRequired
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
          isRequired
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
            disabled={isSendingOtp}
            className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[15px] font-semibold py-3.5 h-[54px] rounded-[16px] transition duration-250 cursor-pointer shadow-md active:scale-95 flex items-center justify-center text-center"
          >
            {isSendingOtp ? 'Sending code...' : 'Create Account'}
          </Button>
        </div>
      </form>
      )}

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
