'use client';

import React from 'react';
import { motion } from 'motion/react';
import { KeyRound } from 'lucide-react';
import Link from 'next/link';

// Member accounts live in IMS, which has no password reset endpoint yet (only ChangePassword for a
// logged-in member), so the spa resets forgotten passwords for now.
export default function ForgotPasswordFormCard() {
  return (
    <motion.div
      key="forgot-password"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-[32px] p-6 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-center"
      id="forgot-password-card"
    >
      <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-[#01652f]/8 text-[#01652f]">
        <KeyRound className="w-6 h-6" />
      </div>
      <h1 className="font-sans font-normal text-[#1A1A1A] text-[24px] sm:text-[31px] tracking-tight leading-none">Forgot Password</h1>
      <p className="text-[#556259] text-[14px] mt-4 font-light leading-relaxed">
        Online password reset isn&apos;t available yet. Contact the spa with the phone number on your account and
        we&apos;ll reset your password for you.
      </p>

      <Link
        href="/contact"
        className="mt-8 w-full bg-[#01652f] hover:bg-[#014e24] text-white text-[15px] font-semibold h-[54px] rounded-[16px] transition shadow-md active:scale-95 flex items-center justify-center"
      >
        Contact the Spa
      </Link>

      <div className="mt-6 text-[13px] text-neutral-600">
        Remembered your password?{' '}
        <Link href="/account/login" className="font-semibold text-[#01652f] hover:underline">
          Log in
        </Link>
      </div>
    </motion.div>
  );
}
