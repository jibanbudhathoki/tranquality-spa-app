import React from 'react';
import { Button } from "@/components/ui/Button";
import { X, FileText, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Textarea } from '@/components/ui/textarea';
import { Career } from '@/types/cms.types';
import RequiredMark from '@/components/ui/RequiredMark';

interface CareerDetailModalProps {
  isApplying: boolean;
  job: Career;
  handleCloseModal: () => void;
  applicationSubmitted: boolean;
  handleApplySubmit: (e: React.FormEvent) => void;
  applicantName: string;
  setApplicantName: (val: string) => void;
  applicantEmail: string;
  setApplicantEmail: (val: string) => void;
  applicantPhone: string;
  setApplicantPhone: (val: string) => void;
  applicantMessage: string;
  setApplicantMessage: (val: string) => void;
  resumeFile: File | null;
  setResumeFile: (file: File | null) => void;
  submittingApp: boolean;
  applicationError?: string;
}

export default function CareerDetailModal({
  isApplying,
  job,
  handleCloseModal,
  applicationSubmitted,
  handleApplySubmit,
  applicantName,
  setApplicantName,
  applicantEmail,
  setApplicantEmail,
  applicantPhone,
  setApplicantPhone,
  applicantMessage,
  setApplicantMessage,
  resumeFile,
  setResumeFile,
  submittingApp,
  applicationError
}: CareerDetailModalProps) {
  if (!isApplying) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden" id="career-application-overlay">
      {/* Ambient Dark backdrop filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        exit={{ opacity: 0 }}
        onClick={handleCloseModal}
        className="absolute inset-0 bg-[#312B26]/60 backdrop-blur-sm"
      />

      {/* Slide-over sheet panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative w-full max-w-[550px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-[#EDE9E1] z-10 text-left"
      >
        {/* Header block with close anchor */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-[#FDFCFB]/70 select-none">
          <div>
            <h3 className="text-neutral-900 font-bold text-[16px] sm:text-xl">
              Apply for Position
            </h3>
            <p className="text-neutral-500 text-xs font-light mt-0.5">
              {[job.title, job.location].filter(Boolean).join(' — ')}
            </p>
          </div>
          <Button variant="unstyled" size="auto"
            type="button"
            onClick={handleCloseModal}
            className="p-1.5 rounded-full hover:bg-neutral-100/85 text-neutral-400 hover:text-neutral-800 transition"
          >
            <X className="w-5.5 h-5.5" />
          </Button>
        </div>

        {/* Drawer container body scrollable */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6">
          {!applicationSubmitted ? (
            <form onSubmit={handleApplySubmit} className="space-y-5" id="detail-application-form">
              {/* Tiny introduction context */}
              <div className="bg-[#01652f]/5 p-4 rounded-xl border border-[#01652f]/10 mb-2">
                <span className="text-[10px] font-bold text-[#01652f] uppercase tracking-wider block mb-1">
                  Application Guideline
                </span>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed font-light">
                  Please provide your contact details, phone, and upload your professional CV. Our tranquility recruitment managers will reach out to schedule an interview.
                </p>
              </div>

              {/* Input Field: Applicant Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">
                  Full Name<RequiredMark />
                </label>
                <input
                  aria-required="true"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full bg-white border border-[#DDD7CD] rounded-lg px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 h-11 font-light"
                />
              </div>

              {/* Input Field: Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">
                  Email Address<RequiredMark />
                </label>
                <input
                  aria-required="true"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full bg-white border border-[#DDD7CD] rounded-lg px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 h-11 font-light"
                />
              </div>

              {/* Input Field: Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">
                  Phone Number<RequiredMark />
                </label>
                <input
                  aria-required="true"
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  className="w-full bg-white border border-[#DDD7CD] rounded-lg px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 h-11 font-light"
                />
              </div>

              {/* Input Field: Cover Note */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">
                  Brief Cover Note / Experience Summary<RequiredMark />
                </label>
                <Textarea
                  aria-required="true"
                  rows={4}
                  required
                  placeholder="Describe your spa therapy management background..."
                  value={applicantMessage}
                  onChange={(e) => setApplicantMessage(e.target.value)}
                  className="w-full bg-white border border-[#DDD7CD] rounded-lg px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 resize-none font-light"
                />
              </div>

              {/* CV Attachments file selection widget */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">
                  CV / Resume File<RequiredMark />
                </label>
                <div className="border-2 border-dashed border-[#DDD7CD] rounded-xl p-5 hover:border-[#01652f]/50 transition bg-neutral-50/45 cursor-pointer text-center relative">
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center gap-2 text-neutral-500">
                    <FileText className="w-8 h-8 text-neutral-400 mb-1" />
                    <span className="text-xs font-medium text-neutral-800">
                      {resumeFile ? resumeFile.name : 'Click to select or drag Resume file'}
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      Supports PDF, DOC, DOCX up to 10MB
                    </span>
                  </div>
                </div>
              </div>

              {applicationError && (
                <div className="text-sm text-red-600 font-medium">
                  {applicationError}
                </div>
              )}

              {/* Form Submittals action controls */}
              <div className="pt-4 select-none">
                <Button variant="unstyled" size="auto"
                  type="submit"
                  disabled={submittingApp}
                  className="w-full bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[14px] font-semibold py-3 rounded-lg transition duration-205 shadow-md flex items-center justify-center gap-2 h-12 cursor-pointer"
                >
                  {submittingApp ? (
                    <>
                      <span className="animate-spin text-sm">⬤</span>
                      <span>Sending Application...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Application</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          ) : (
            /* Animated success message */
            <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center space-y-5" id="detail-app-success">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-[#01652f]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-neutral-900 font-bold text-[18px] sm:text-xl leading-snug">
                  Application Registered!
                </h4>
                <p className="text-neutral-500 text-xs font-light max-w-sm mx-auto mt-2 leading-relaxed">
                  Hey <strong>{applicantName}</strong>, thank you for applying for the <strong>{job.title}</strong> vacancy at Tranquility Spa. Our wellness recruits and sanctuary directors will review your CV profile and contact you via email soon.
                </p>
              </div>

              <div className="bg-[#FAFBFB] p-4 rounded-xl border border-[#EDE9E1] text-[12.5px] text-left space-y-2 w-full max-w-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Position Applied:</span>
                  <span className="font-bold text-neutral-800">{job.title}</span>
                </div>
                {job.location && (
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Location:</span>
                    <span className="font-bold text-neutral-800">{job.location}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-neutral-500">Applicant Email:</span>
                  <span className="font-semibold text-neutral-800 font-mono text-[11.5px]">{applicantEmail}</span>
                </div>
              </div>

              <div className="pt-4 w-full">
                <Button variant="unstyled" size="auto"
                  type="button"
                  onClick={handleCloseModal}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition cursor-pointer text-center"
                >
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
