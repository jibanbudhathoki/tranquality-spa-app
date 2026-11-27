'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Button } from "@/components/ui/Button";
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useSpa } from '@/providers/spa-provider';
import { MEMBERSHIPS } from '@/data/spa.data';
import { Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import MembershipSuccessView from '@/components/membership/membershipDetail/MembershipSuccessView';
import { submitMembershipPayment, validateMembershipPaymentPayload } from '@/services/membership.service';
import { Textarea } from '@/components/ui/textarea';
import RequiredMark from '@/components/ui/RequiredMark';

export default function MembershipPaymentForm() {
  const { id } = useParams() as { id: string };
  const { user } = useSpa();
  const [tier, setTier] = useState<any | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (id) {
      const found = MEMBERSHIPS.find((item) => item.id === id);
      setTier(found || MEMBERSHIPS[0]);
    }
  }, [id]);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setPhone(user.phone || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const getServiceLabel = () => {
    if (!tier) return 'Membership';
    if (tier.title === 'Tranquility Premium' || tier.title === 'Tranquility Premium 2' || tier.title === 'Tranquility Luxury') {
      return 'Indoor Membership';
    }
    return tier.title || 'Indoor Membership';
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    try {
      const validatedPayload = validateMembershipPaymentPayload({
        fullName,
        phone,
        email,
        selectedFile,
        additionalNotes,
      });

      setIsSubmitting(true);
      await submitMembershipPayment(validatedPayload);

      setPurchaseSuccess(true);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : 'Please check the form fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!tier) {
    return null;
  }

  if (purchaseSuccess) {
    return (
      <MembershipSuccessView
        fullName={fullName}
        tier={tier}
        phone={phone}
        id={id}
        getServiceLabel={getServiceLabel}
      />
    );
  }

  return (
    <motion.div
      key="membership-payment-form"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_4px_30px_rgba(224,218,206,0.15)] text-left flex flex-col justify-between"
      id="membership-right-payment-details-card"
    >
      <div>
        <h2 className="text-[#1A1A1A] text-[28px] sm:text-[31px] font-normal tracking-tight">
          Payment Details
        </h2>
        <p className="text-neutral-600 text-[13.5px] mt-2.5 leading-relaxed font-light">
          To verify your order, please upload a clear photo or screenshot of your transaction receipt with the required information section below.
        </p>

        <form onSubmit={handlePaymentSubmit} className="mt-8 space-y-5" id="checkout-receipt-form">
          <div className="space-y-1.5" id="input-checkout-fullname">
            <label className="text-[13px] font-medium text-neutral-700 block">Full Name<RequiredMark /></label>
            <input
              aria-required="true"
              type="text"
              placeholder="Enter your fullname"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
            />
          </div>

          <div className="space-y-1.5" id="input-checkout-phone">
            <label className="text-[13px] font-medium text-neutral-700 block">Phone Number<RequiredMark /></label>
            <input
              aria-required="true"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
            />
          </div>

          <div className="space-y-1.5" id="input-checkout-email">
            <label className="text-[13px] font-medium text-neutral-700 block">Email Address<RequiredMark /></label>
            <input
              aria-required="true"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
            />
          </div>

          <div className="space-y-1.5" id="input-checkout-screenshot">
            <label className="text-[13px] font-medium text-neutral-700 block">Payment Proof / Screenshot<RequiredMark /></label>
            <div className="flex items-center gap-3 pt-1 select-none">
              <Button variant="unstyled" size="auto"
                type="button"
                onClick={handleChooseFileClick}
                className="bg-[#01652f] hover:bg-[#014e24] text-white text-[13px] font-medium py-2.5 px-4 rounded-lg shadow-sm transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                Choose file
              </Button>
              <span className="text-[13px] text-neutral-500 font-normal truncate max-w-[180px] sm:max-w-[280px]">
                {selectedFile ? selectedFile.name : 'No file chosen'}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {filePreview && (
              <div className="mt-3 relative w-16 h-16 rounded-lg overflow-hidden border border-[#D5CDBC] shadow-inner select-none bg-neutral-100">
                <Image src={filePreview} alt="Slip Verification Preview" fill className="object-cover" unoptimized />
              </div>
            )}
          </div>

          <div className="space-y-1.5" id="input-checkout-notes">
            <label className="text-[13px] font-medium text-neutral-700 block">Additional Notes</label>
            <Textarea
              rows={3}
              placeholder="Anything we should know? e.g. preferred branch or start date (optional)"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm resize-none"
            />
          </div>

          {validationError && (
            <p className="text-xs text-red-650 font-semibold flex items-center gap-1.5 pt-1">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </p>
          )}

          <div className="pt-3 select-none">
            <Button variant="unstyled" size="auto"
              type="submit"
              disabled={isSubmitting}
              className="bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-350 text-white text-[14.5px] py-3 rounded-lg transition duration-200 cursor-pointer shadow-md w-full sm:w-[240px] flex items-center justify-center text-center font-medium font-sans h-12"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Uploading Slip...</span>
                </span>
              ) : (
                'Submit'
              )}
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
