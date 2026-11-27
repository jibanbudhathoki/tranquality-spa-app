'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/Button";
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, Clock } from 'lucide-react';
import { useSpa } from '@/providers/spa-provider';
import PaymentBankTransferCard from '@/components/payment/PaymentBankTransferCard';
import PaymentSuccessView from '@/components/payment/PaymentSuccessView';
import { submitPaymentProof, validatePaymentPayload } from '@/services/payment.service';
import { Textarea } from '@/components/ui/textarea';
import RequiredMark from '@/components/ui/RequiredMark';

export default function PaymentDetailsForm() {
  const searchParams = useSearchParams();
  const { user } = useSpa();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const nameParam = searchParams?.get('name');
    const emailParam = searchParams?.get('email');
    const phoneParam = searchParams?.get('phone');

    setFullName(nameParam || user?.fullName || '');
    setEmail(emailParam || user?.email || '');
    setPhone(phoneParam || user?.phone || '');
  }, [searchParams, user]);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setFilePreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      setFilePreview(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    try {
      const validatedPayload = validatePaymentPayload({
        fullName,
        phone,
        email,
        selectedFile,
        additionalNotes,
      });

      setIsSubmitting(true);
      await submitPaymentProof(validatedPayload);
      setIsSuccess(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Please check the form fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return <PaymentSuccessView fullName={fullName} email={email} selectedFile={selectedFile} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-11 w-full items-stretch">
      <PaymentBankTransferCard
        initialReason={searchParams?.get('reason') ?? 'Membership activation'}
        initialAmount={searchParams?.get('amount') ?? ''}
      />

      <div
        className="bg-white rounded-[28px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_16px_50px_rgba(224,218,206,0.25)] text-left flex flex-col justify-between"
        id="payment-details-form-card"
      >
        <div>
          <h2 className="text-neutral-800 text-[28px] sm:text-[32px] font-normal tracking-tight font-sans">
            Payment Details
          </h2>
          <p className="text-[#5C5C5C] text-[13.5px] mt-2.5 leading-relaxed font-light">
            To verify your order, please upload a clear photo or screenshot of your transaction receipt with the required information section below.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Full Name Input */}
            <div className="space-y-1.5" id="input-group-fullname">
              <label className="text-[13px] font-medium text-neutral-700 block">Full Name<RequiredMark /></label>
              <input
                aria-required="true"
                type="text"
                placeholder="Enter your fullname"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-450 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
              />
            </div>

            <div className="space-y-1.5" id="input-group-phone">
              <label className="text-[13px] font-medium text-neutral-700 block">Phone Number<RequiredMark /></label>
              <input
                aria-required="true"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-450 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
              />
            </div>

            <div className="space-y-1.5" id="input-group-email">
              <label className="text-[13px] font-medium text-neutral-700 block">Email Address<RequiredMark /></label>
              <input
                aria-required="true"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-450 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm h-12"
              />
            </div>

            <div className="space-y-1.5" id="input-group-screenshot">
              <label className="text-[13px] font-medium text-neutral-700 block">Payment Proof / Screenshot<RequiredMark /></label>
              <div className="flex items-center gap-3 pt-1">
                <Button variant="unstyled" size="auto"
                  type="button"
                  onClick={triggerFileSelect}
                  className="bg-[#01652f] hover:bg-[#014e24] text-white text-[13px] font-medium py-2.5 px-4 rounded-lg shadow-sm transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Choose file
                </Button>
                <span className="text-[13px] text-neutral-500 font-normal truncate max-w-[200px]">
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
                <div className="mt-3 relative w-20 h-20 rounded-lg overflow-hidden border border-[#D5CDBC] shadow-inner select-none bg-neutral-55">
                  <Image src={filePreview} alt="Receipt Preview" fill className="object-cover" unoptimized />
                </div>
              )}
            </div>

            <div className="space-y-1.5" id="input-group-notes">
              <label className="text-[13px] font-medium text-neutral-700 block">Additional Notes</label>
              <Textarea
                rows={3}
                placeholder="Anything we should know about this payment? (optional)"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-450 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm resize-none"
              />
            </div>

            {errorMessage && (
              <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </p>
            )}

            <div className="pt-2 select-none">
              <Button variant="unstyled" size="auto"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-wider py-3.5 h-12 rounded-xl transition duration-200 cursor-pointer shadow-md active:scale-95 flex items-center justify-center disabled:bg-neutral-350"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>Uploading receipt proof...</span>
                  </span>
                ) : (
                  'Submit'
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
