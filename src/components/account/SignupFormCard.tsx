'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Mail, Phone, Lock } from 'lucide-react';
import Link from 'next/link';
import { useSpa } from '@/providers/spa-provider';
import { validateSignupPayload, submitSignup } from '@/services/auth.service';
import AccountSuccessCard from '@/components/account/AccountSuccessCard';

export default function SignupFormCard() {
  const router = useRouter();
  const { loginUser } = useSpa();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const validatedPayload = validateSignupPayload({ email, phone, password });
      setIsSubmitting(true);
      const response = await submitSignup(validatedPayload);

      loginUser({
        fullName: response.data?.user.fullName ?? '',
        email: response.data?.user.email ?? '',
        phone: response.data?.user.phone ?? '',
        membershipType: response.data?.user.membershipType ?? '',
      });
      setIsSuccess(true);

      setTimeout(() => {
        router.push('/booking');
      }, 1500);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Please check the form fields.');
    } finally {
      setIsSubmitting(false);
    }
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
          Experience the ultimate in relaxation and luxury.
        </p>
      </div>

      <form onSubmit={handleSignupSubmit} className="space-y-5" id="signup-form">
        <div className="space-y-1.5" id="group-signup-email">
          <label className="text-[13.5px] font-medium text-neutral-700 block">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-[50px] pr-4 bg-[#F4F6F8] border border-[#E2E8F0] rounded-[16px] text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:bg-white focus:ring-1 focus:ring-[#01652f]/45 transition h-[54px]"
            />
          </div>
        </div>

        <div className="space-y-1.5" id="group-signup-phone">
          <label className="text-[13.5px] font-medium text-neutral-700 block">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-[50px] pr-4 bg-[#F4F6F8] border border-[#E2E8F0] rounded-[16px] text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:bg-white focus:ring-1 focus:ring-[#01652f]/45 transition h-[54px]"
            />
          </div>
        </div>

        <div className="space-y-1.5" id="group-signup-password">
          <label className="text-[13.5px] font-medium text-neutral-700 block">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Enter your full name"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-[50px] pr-4 bg-[#F4F6F8] border border-[#E2E8F0] rounded-[16px] text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:bg-white focus:ring-1 focus:ring-[#01652f]/45 transition h-[54px]"
            />
          </div>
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
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </div>
      </form>

      <div className="text-center mt-6 text-[13px] text-neutral-600">
        Already have an account?{' '}
        <Link
          href="/account/login"
          className="font-semibold text-[#01652f] hover:underline"
        >
          Log in
        </Link>
      </div>
    </motion.div>
  );
}
