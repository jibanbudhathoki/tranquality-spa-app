'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { motion } from 'motion/react';
import { User, Lock, KeyRound, Mail } from 'lucide-react';
import Link from 'next/link';
import { forgotPasswordSchema, resetPasswordSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useForgotPassword, useResetPassword } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';
import AccountSuccessCard from '@/components/account/AccountSuccessCard';
import AuthField from '@/components/account/AuthField';

// Step 1: request a reset code. Step 2: enter the code and a new password.
export default function ForgotPasswordFormCard() {
  const { mutate: requestCode, isPending: isRequesting } = useForgotPassword();
  const { mutate: resetPassword, isPending: isResetting } = useResetPassword();

  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [username, setUsername] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleRequestCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsed = forgotPasswordSchema.safeParse({ username });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    requestCode(parsed.data, {
      onSuccess: () => setStep('reset'),
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not send the reset code. Please try again.')),
    });
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const parsed = resetPasswordSchema.safeParse({ username, code, password, passwordConfirmation });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    resetPassword(parsed.data, {
      onSuccess: () => setStep('done'),
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not reset your password. Please try again.')),
    });
  };

  if (step === 'done') {
    return (
      <div className="w-full max-w-[460px] space-y-5 text-center">
        <AccountSuccessCard
          motionKey="reset-success"
          title="Password Updated"
          description="Your password has been reset. You can now log in with your new password."
          id="reset-password-success"
        />
        <Link href="/account/login" className="inline-block text-[13px] font-semibold text-[#01652f] hover:underline">
          Go to login
        </Link>
      </div>
    );
  }

  const isPending = isRequesting || isResetting;

  return (
    <motion.div
      key={`forgot-password-${step}`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-[32px] p-10 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-left"
      id="forgot-password-card"
    >
      <div className="text-center mb-8">
        <h1 className="font-sans font-normal text-[#1A1A1A] text-[31px] tracking-tight leading-none">
          {step === 'request' ? 'Forgot Password' : 'Reset Password'}
        </h1>
        <p className="text-[#556259] text-[13.5px] mt-2.5 font-light leading-snug">
          {step === 'request'
            ? 'Enter your email or phone number to find your account.'
            : 'Enter the code from your email and choose a new password.'}
        </p>
      </div>

      <form onSubmit={step === 'request' ? handleRequestCode : handleReset} className="space-y-5" id="forgot-password-form">
        {/* The CMS always emails the reset code, even when the customer enters a phone number */}
        <div className="flex items-start gap-2.5 rounded-[14px] bg-[#01652f]/5 border border-[#01652f]/15 px-4 py-3 text-[12.5px] text-[#2F4A3A] leading-snug">
          <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#01652f]" />
          <p>
            {step === 'request'
              ? 'The reset code is sent by email only (not SMS), to the email address on your account, even if you enter your phone number.'
              : 'We have emailed a reset code to the email address on your account. Check your spam folder if you don\u2019t see it.'}
          </p>
        </div>

        {step === 'request' ? (
          <AuthField
            id="forgot-username"
            label="Email or Phone Number"
            icon={User}
            autoComplete="username"
            placeholder="Enter your email or phone number"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        ) : (
          <>
            <AuthField
              id="reset-code"
              label="Reset Code"
              icon={KeyRound}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="Enter the code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <AuthField
              id="reset-password"
              label="New Password"
              icon={Lock}
              type="password"
              autoComplete="new-password"
              placeholder="Min. 8 chars, mixed case, number & symbol"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <AuthField
              id="reset-password-confirmation"
              label="Confirm New Password"
              icon={Lock}
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter your new password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
            />
          </>
        )}

        {errorMsg && (
          <p className="text-xs text-red-600 font-medium pt-1">
            {errorMsg}
          </p>
        )}

        <div className="pt-2">
          <Button variant="unstyled" size="auto"
            type="submit"
            disabled={isPending}
            className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[15px] font-semibold py-3.5 h-[54px] rounded-[16px] transition duration-250 cursor-pointer shadow-md active:scale-95 flex items-center justify-center text-center"
          >
            {step === 'request'
              ? (isRequesting ? 'Sending code...' : 'Send Reset Code')
              : (isResetting ? 'Resetting...' : 'Reset Password')}
          </Button>
        </div>

        {step === 'reset' && (
          <Button variant="unstyled" size="auto"
            type="button"
            disabled={isPending}
            onClick={() => { setErrorMsg(''); setStep('request'); }}
            className="w-full text-[12.5px] font-semibold text-[#01652f] hover:underline"
          >
            Didn&apos;t get a code? Send again
          </Button>
        )}
      </form>

      <div className="text-center mt-6 text-[13px] text-neutral-600">
        Remembered your password?{' '}
        <Link href="/account/login" className="font-semibold text-[#01652f] hover:underline">
          Log in
        </Link>
      </div>
    </motion.div>
  );
}
