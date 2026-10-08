'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { AnimatePresence } from 'motion/react';
import CareerHero from '@/components/career/CareerHero';
import CareerFilters from '@/components/career/CareerFilters';
import CareerOpenings from '@/components/career/CareerOpenings';
import CareerModal from '@/components/career/CareerModal';
import { INITIAL_JOBS } from '@/data/career.data';
import { validateCareerApplicationPayload, submitCareerApplication } from '@/services/career.service';
import { Container } from '@/components/ui/Container';

export function CareerPageContent() {
  const router = useRouter();
  
  const [jobTypeChecked, setJobTypeChecked] = useState(true);
  const [hospitalityChecked, setHospitalityChecked] = useState(true);
  const [retailChecked, setRetailChecked] = useState(true);
  const [kathmanduChecked, setKathmanduChecked] = useState(true);
  const [pokharaChecked, setPokharaChecked] = useState(true);
  const [nepalChecked, setNepalChecked] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const [filteredJobs, setFilteredJobs] = useState(INITIAL_JOBS);

  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
  const [applicationError, setApplicationError] = useState('');

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    let result = INITIAL_JOBS;

    if (!jobTypeChecked) {
      result = result.filter(j => j.type !== 'Full time');
    }

    result = result.filter(j => {
      if (j.industry === 'Hospitality' && !hospitalityChecked) return false;
      if (j.industry === 'Retail' && !retailChecked) return false;
      return true;
    });

    result = result.filter(j => {
      if (j.city === 'Kathmandu' && !kathmanduChecked) return false;
      if (j.city === 'Pokhara' && !pokharaChecked) return false;
      return true;
    });

    if (!nepalChecked) {
      result = result.filter(j => j.country !== 'Nepal');
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(j => 
        j.title.toLowerCase().includes(q) || 
        j.summary.toLowerCase().includes(q) ||
        j.industry.toLowerCase().includes(q)
      );
    }

    if (locationQuery.trim()) {
      const loc = locationQuery.toLowerCase();
      result = result.filter(j => 
        j.location.toLowerCase().includes(loc) ||
        j.city.toLowerCase().includes(loc) ||
        j.country.toLowerCase().includes(loc)
      );
    }

    setFilteredJobs(result);
  }, [
    jobTypeChecked, 
    hospitalityChecked, 
    retailChecked, 
    kathmanduChecked, 
    pokharaChecked, 
    nepalChecked,
    searchQuery,
    locationQuery
  ]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    setSelectedJob(null);
    setApplicationSubmitted(false);
    setSubmittingApp(false);
    setApplicationError('');
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantMessage('');
    setResumeFile(null);
  };

  const handleViewOpenings = () => {
    const el = document.getElementById('openings-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFB] text-[#1A1A1A] flex flex-col font-sans" id="career-page-root">
      
      <Header />

      <CareerHero handleViewOpenings={handleViewOpenings} />

      <Container className="py-12 md:py-20 w-full flex-grow text-left" id="openings-section">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          <CareerFilters
            jobTypeChecked={jobTypeChecked}
            setJobTypeChecked={setJobTypeChecked}
            hospitalityChecked={hospitalityChecked}
            setHospitalityChecked={setHospitalityChecked}
            retailChecked={retailChecked}
            setRetailChecked={setRetailChecked}
            kathmanduChecked={kathmanduChecked}
            setKathmanduChecked={setKathmanduChecked}
            pokharaChecked={pokharaChecked}
            setPokharaChecked={setPokharaChecked}
            nepalChecked={nepalChecked}
            setNepalChecked={setNepalChecked}
          />

          <CareerOpenings
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            locationQuery={locationQuery}
            setLocationQuery={setLocationQuery}
            handleSearchSubmit={handleSearchSubmit}
            filteredJobs={filteredJobs}
          />
        </div>

      </Container>

      <AnimatePresence>
        {selectedJob && (
          <CareerModal
            selectedJob={selectedJob}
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
        )}
      </AnimatePresence>

      <Footer />

    </div>
  );
}
