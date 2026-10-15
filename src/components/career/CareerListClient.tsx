'use client';

import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { AnimatePresence } from 'motion/react';
import CareerHero from '@/components/career/CareerHero';
import CareerFilters, { FilterGroup } from '@/components/career/CareerFilters';
import CareerOpenings from '@/components/career/CareerOpenings';
import CareerModal from '@/components/career/CareerModal';
import { Career } from '@/types/cms.types';
import { validateCareerApplicationPayload, submitCareerApplication } from '@/services/career.service';
import { Container } from '@/components/ui/Container';

const groupOptions = (values: (string | undefined)[]) => {
  const counts = new Map<string, number>();
  for (const value of values) if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value));
};

// Field each filter group reads from a job
const FILTER_FIELDS = {
  jobType: (job: Career) => job.jobType,
  department: (job: Career) => job.department,
  location: (job: Career) => job.location,
} as const;

export function CareerPageContent({ jobs }: { jobs: Career[] }) {
  const [excluded, setExcluded] = useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const filterGroups: FilterGroup[] = [
    { key: 'jobType', label: 'Job Type', options: groupOptions(jobs.map(FILTER_FIELDS.jobType)) },
    { key: 'department', label: 'Department', options: groupOptions(jobs.map(FILTER_FIELDS.department)) },
    { key: 'location', label: 'Location', options: groupOptions(jobs.map(FILTER_FIELDS.location)) },
  ];

  const handleToggleFilter = (groupKey: string, value: string, checked: boolean) => {
    setExcluded((prev) => {
      const current = prev[groupKey] ?? [];
      return { ...prev, [groupKey]: checked ? current.filter((v) => v !== value) : [...current, value] };
    });
  };

  const query = searchQuery.trim().toLowerCase();
  const location = locationQuery.trim().toLowerCase();
  const filteredJobs = jobs.filter((job) => {
    for (const [key, read] of Object.entries(FILTER_FIELDS)) {
      const value = read(job);
      if (value && excluded[key]?.includes(value)) return false;
    }
    if (query && ![job.title, job.department, job.summary].some((field) => field?.toLowerCase().includes(query))) {
      return false;
    }
    if (location && !job.location?.toLowerCase().includes(location)) return false;
    return true;
  });

  const [selectedJob, setSelectedJob] = useState<Career | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
  const [applicationError, setApplicationError] = useState('');

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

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
          
          <CareerFilters groups={filterGroups} excluded={excluded} onToggle={handleToggleFilter} />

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
