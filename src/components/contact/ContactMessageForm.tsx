'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { getZodFieldErrors } from '@/schemas/utils.schema';
import { submitContactMessage, validateContactPayload } from '@/services/contact.service';
import { Textarea } from '@/components/ui/textarea';
import RequiredMark from '@/components/ui/RequiredMark';

export default function ContactMessageForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validatedPayload = validateContactPayload({
        firstName,
        lastName,
        email,
        phoneNumber,
        message,
      });

      setErrors({});
      setIsSubmitting(true);

      await submitContactMessage(validatedPayload);
      setIsSubmitted(true);
    } catch (error) {
      if (error instanceof Error) {
        if ('issues' in (error as any)) {
          setErrors(getZodFieldErrors((error as any)));
        } else {
          setErrors({ form: error.message });
        }
      } else {
        setErrors({ form: 'Please check the form fields.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhoneNumber('');
    setMessage('');
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="lg:col-span-7 flex" id="contact-right-panel">
      <div className="w-full bg-[#F5F5F7] rounded-[32px] p-8 md:p-12 shadow-[0_24px_50px_rgba(0,0,0,0.04)] flex flex-col justify-between">
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6 text-left w-full flex flex-col justify-between h-full"
              id="contact-form"
            >
              <div className="space-y-6">
                <h2 className="text-[#1A1A1A] text-[24px] sm:text-[34px] font-bold tracking-tight">
                  Send A Message
                </h2>

                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[14px] font-semibold text-neutral-800 block">
                      First Name<RequiredMark />
                    </label>
                    <input
                      aria-required="true"
                      type="text"
                      required
                      placeholder="Enter your Firstname"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E7] rounded-xl px-4 py-3 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f] focus:ring-1 focus:ring-[#01652f]/10 h-12 font-normal transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-600">{errors.firstName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[14px] font-semibold text-neutral-800 block">
                      Last Name<RequiredMark />
                    </label>
                    <input
                      aria-required="true"
                      type="text"
                      required
                      placeholder="Enter your Lastname"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E7] rounded-xl px-4 py-3 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f] focus:ring-1 focus:ring-[#01652f]/10 h-12 font-normal transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-600">{errors.lastName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[14px] font-semibold text-neutral-800 block">
                      Email Address<RequiredMark />
                    </label>
                    <input
                      aria-required="true"
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E7] rounded-xl px-4 py-3 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f] focus:ring-1 focus:ring-[#01652f]/10 h-12 font-normal transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[14px] font-semibold text-neutral-800 block">
                      Phone Number<RequiredMark />
                    </label>
                    <input
                      aria-required="true"
                      type="tel"
                      required
                      placeholder="Enter your Phone number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E7] rounded-xl px-4 py-3 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f] focus:ring-1 focus:ring-[#01652f]/10 h-12 font-normal transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
                    />
                    {errors.phoneNumber && (
                      <p className="text-xs text-red-600">{errors.phoneNumber}</p>
                    )}
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <label htmlFor="contact-message" className="text-[14px] font-semibold text-neutral-800 block">
                      Message<RequiredMark />
                    </label>
                    <Textarea
                      aria-required="true"
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Enter your message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white border border-[#E5E5E7] rounded-xl px-4 py-3.5 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f] focus:ring-1 focus:ring-[#01652f]/10 min-h-[140px] resize-none font-normal transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {errors.form && (
                <p className="text-sm text-red-600 font-medium text-center">{errors.form}</p>
              )}

              <div className="pt-6 select-none flex justify-center w-full">
                <Button variant="unstyled" size="auto"
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[15px] font-bold py-3.5 rounded-xl transition duration-150 cursor-pointer flex items-center justify-center gap-2 h-12 w-full max-w-[340px] shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin text-sm">⬤</span>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit</span>
                  )}
                </Button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success-panel"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-8 sm:py-12 text-center space-y-6 w-full"
              id="contact-success-state"
            >
              <div className="w-16 h-16 bg-[#01652f]/10 rounded-full flex items-center justify-center text-[#01652f]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1A1A1A] font-bold text-[20px] sm:text-2xl leading-tight">
                  Message Sent Successfully!
                </h4>
                <p className="text-neutral-500 text-sm font-light max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, <strong>{firstName}</strong>. Your inquiry has been routed to our wellness sanctuary coordinators. We will reply to your email at <strong>{email}</strong> shortly.
                </p>
              </div>

              <div className="pt-4 w-full max-w-sm select-none">
                <Button variant="unstyled" size="auto"
                  type="button"
                  onClick={handleReset}
                  className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition cursor-pointer text-center"
                >
                  Send Another Message
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
