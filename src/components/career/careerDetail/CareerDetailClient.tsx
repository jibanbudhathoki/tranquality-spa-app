'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Mail, ChevronRight, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CareerDetailModal from '@/components/career/careerDetail/CareerDetailModal';
import CareerDetailHero from '@/components/career/careerDetail/CareerDetailHero';
import CareerDetailContent from '@/components/career/careerDetail/CareerDetailContent';
import CareerDetailInfo from '@/components/career/careerDetail/CareerDetailInfo';
import { validateCareerApplicationPayload, submitCareerApplication } from '@/services/career.service';
import { Container } from '@/components/ui/Container';

export function CareerDetailPageContent() {
  const router = useRouter();

  const [isApplying, setIsApplying] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
  const [applicationError, setApplicationError] = useState('');

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [shareSuccess, setShareSuccess] = useState(false);

  const handleShareEmail = () => {
    setShareSuccess(true);
    setTimeout(() => {
      setShareSuccess(false);
    }, 2000);
    window.location.href = `mailto:?subject=Job vacancy at Tranquility Spa: Spa Manager&body=Check out this job opening at Tranquility Spa Kalanki for Spa Manager: ${window.location.href}`;
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationError('');

    try {
      const validatedPayload = validateCareerApplicationPayload({
        applicantName,
        applicantEmail,
        applicantPhone,
        applicantMessage,
        resumeFile,
      });

      setSubmittingApp(true);
      await submitCareerApplication(validatedPayload);
      setApplicationSubmitted(true);
    } catch (error) {
      setApplicationError(error instanceof Error ? error.message : 'Please check the form fields.');
    } finally {
      setSubmittingApp(false);
    }
  };

  const handleCloseModal = () => {
    setIsApplying(false);
    setApplicationSubmitted(false);
    setSubmittingApp(false);
    setApplicationError('');
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantMessage('');
    setResumeFile(null);
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="career-detail-root">
      
      <Header />

      <CareerDetailHero 
        setIsApplying={setIsApplying} 
        handleShareEmail={handleShareEmail} 
        shareSuccess={shareSuccess} 
      />

      <Container className="py-8 md:py-10 w-full flex-grow text-left">
        
        <div className="text-neutral-500 text-[12.5px] font-light mb-8 flex items-center gap-1.5 border-b border-neutral-100 pb-3" id="career-breadcrumb">
          <Link href="/career" className="hover:text-[#01652f] hover:underline transition">
            Job listing
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-neutral-800 font-normal">Job details</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start" id="career-split-sections">
          <CareerDetailContent />
          <CareerDetailInfo />
        </div>

      </Container>

      <AnimatePresence>
        <CareerDetailModal
          isApplying={isApplying}
          handleCloseModal={handleCloseModal}
          applicationSubmitted={applicationSubmitted}
          handleApplySubmit={handleApplySubmit}
          applicantName={applicantName}
          setApplicantName={setApplicantName}
          applicantEmail={applicantEmail}
          setApplicantEmail={setApplicantEmail}
          applicantPhone={applicantPhone}
          setApplicantPhone={setApplicantPhone}
          applicantMessage={applicantMessage}
          setApplicantMessage={setApplicantMessage}
          resumeFile={resumeFile}
          setResumeFile={setResumeFile}
          submittingApp={submittingApp}
          applicationError={applicationError}
        />
      </AnimatePresence>

      <Footer />

    </div>
  );
}
