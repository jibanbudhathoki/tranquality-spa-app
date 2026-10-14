import React from 'react';
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, X } from 'lucide-react';
import { TIME_SLOTS } from '@/data/booking.data';
import { Service } from '@/types/service.types';
import { formatDuration } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService: Service | null;
  selectedDur: number;
  availableDates: { value: string; label: string; dayName: string; fullString: string }[];
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  selectedTimeSlot: string;
  setSelectedTimeSlot: (val: string) => void;
  fullName: string;
  setFullName: (val: string) => void;
  phone: string;
  setPhone: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  notes: string;
  setNotes: (val: string) => void;
  validationError: string;
  handleProceedToSummary: (e: React.FormEvent) => void;
}

export default function ScheduleModal({
  isOpen,
  onClose,
  selectedService,
  selectedDur,
  availableDates,
  selectedDate,
  setSelectedDate,
  selectedTimeSlot,
  setSelectedTimeSlot,
  fullName,
  setFullName,
  phone,
  setPhone,
  email,
  setEmail,
  notes,
  setNotes,
  validationError,
  handleProceedToSummary
}: ScheduleModalProps) {
  return (
    <AnimatePresence>
      {isOpen && selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/45 backdrop-blur-xs"
          />
          
          {/* Content box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white rounded-[24px] max-w-lg w-full relative z-10 border border-neutral-100 shadow-2xl overflow-hidden text-left"
          >
            
            {/* Header inside modal */}
            <div className="bg-[#01652f] text-white py-4 px-6 flex justify-between items-center select-none">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-300" />
                <span className="font-semibold text-sm tracking-wide">Schedule Your Therapy</span>
              </div>
              <Button variant="unstyled" size="auto"
                onClick={onClose}
                className="p-1 hover:bg-white/10 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </Button>
            </div>

            {/* Form container */}
            <form onSubmit={handleProceedToSummary} className="p-6 space-y-5">
              
              {/* Outlined Service and duration selection */}
              <div className="bg-[#F5F2EB]/65 p-3.5 rounded-xl border border-[#E4DED5] text-xs">
                <p className="text-neutral-450 font-medium">Selected Treatment:</p>
                <p className="font-bold text-neutral-800 text-sm mt-0.5">{selectedService.title}{selectedDur > 0 && ` @ ${formatDuration(selectedDur)}`}</p>
              </div>

              {/* Date slot section pills */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider block">
                  Preferred Date
                </label>
                <div className="grid grid-cols-4 gap-2 select-none">
                  {availableDates.map((dateObj) => {
                    const isSel = selectedDate === dateObj.value;
                    return (
                      <Button variant="unstyled" size="auto"
                        key={dateObj.value}
                        type="button"
                        onClick={() => setSelectedDate(dateObj.value)}
                        className={`p-2 rounded-lg text-center border text-[11px] font-medium transition cursor-pointer flex flex-col items-center justify-center leading-normal ${
                          isSel
                            ? 'border-[#01652f] bg-[#01652f]/5 text-[#01652f]'
                            : 'border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600'
                        }`}
                      >
                        <span className="text-[9px] text-neutral-400 font-bold block uppercase">{dateObj.dayName}</span>
                        <span className="font-bold mt-0.5">{dateObj.label.split(' ')[0]}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Timing selections */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider block">
                  Preferred Timing Space
                </label>
                <div className="flex flex-wrap gap-1.5 select-none">
                  {TIME_SLOTS.map((slot) => {
                    const isSel = selectedTimeSlot === slot;
                    return (
                      <Button variant="unstyled" size="auto"
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`px-3 py-1.5 rounded-lg text-center border text-[11px] font-medium transition cursor-pointer ${
                          isSel
                            ? 'border-[#01652f] bg-[#01652f]/5 text-[#01652f]'
                            : 'border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600'
                        }`}
                      >
                        {slot}
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Client metadata inputs */}
              <div className="space-y-3.5">
                <label className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider block">
                  Guest Information
                </label>

                <div className="grid grid-cols-2 gap-3.5 text-xs text-neutral-800">
                  <div>
                    <span className="text-neutral-500 block mb-1">Full Name *</span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-2 focus:outline-none focus:border-[#01652f]"
                      placeholder="Pragya Manandhar"
                    />
                  </div>
                  <div>
                    <span className="text-neutral-500 block mb-1">Phone Number *</span>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-2 focus:outline-none focus:border-[#01652f]"
                      placeholder="9841234567"
                    />
                  </div>
                  <div className="col-span-2">
                    <span className="text-neutral-500 block mb-1">Email Address *</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-2 focus:outline-none focus:border-[#01652f]"
                      placeholder="pragya@gmail.com"
                    />
                  </div>
                  <div className="col-span-2">
                    <span className="text-neutral-500 block mb-1">Special Precautions / Preferences (Optional)</span>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-2 h-14 resize-none focus:outline-none focus:border-[#01652f]"
                      placeholder="Lavender oil, high foot fatigue..."
                    />
                  </div>
                </div>
              </div>

              {validationError && (
                <p className="text-xs text-red-650 font-bold mt-1">
                  ⚠️ {validationError}
                </p>
              )}

              {/* Trigger */}
              <div className="pt-2">
                <Button variant="unstyled" size="auto"
                  type="submit"
                  className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition cursor-pointer select-none text-center"
                >
                  Confirm & Proceed to Summary
                </Button>
              </div>

            </form>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
