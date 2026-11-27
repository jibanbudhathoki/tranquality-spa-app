'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { User, Mail, Phone, CalendarDays, CheckCircle2 } from 'lucide-react';
import { profileUpdateSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useUpdateProfile } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';
import { Gender, UserSession } from '@/types/auth.types';
import AuthField from '@/components/account/AuthField';

const GENDERS: { value: Gender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

// Editable profile details; initial values come from the logged-in customer.
export default function ProfileForm({ user }: { user: UserSession }) {
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [gender, setGender] = useState<Gender | undefined>(user.gender);
  const [dob, setDob] = useState(user.dob ?? '');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const isDirty =
    firstName !== user.firstName ||
    lastName !== user.lastName ||
    email !== user.email ||
    phone !== user.phone ||
    gender !== user.gender ||
    dob !== (user.dob ?? '');

  const clearMessages = () => {
    setErrorMsg('');
    setSavedMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();

    const parsed = profileUpdateSchema.safeParse({
      firstName,
      lastName,
      email,
      phone,
      gender,
      dob: dob || undefined,
    });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    updateProfile(parsed.data, {
      onSuccess: () => setSavedMsg('Your profile has been updated.'),
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not update your profile. Please try again.')),
    });
  };

  return (
    <form onSubmit={handleSubmit} onChange={clearMessages} className="space-y-5" id="profile-form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthField
          id="profile-first-name"
          isRequired
          label="First Name"
          icon={User}
          autoComplete="given-name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <AuthField
          id="profile-last-name"
          isRequired
          label="Last Name"
          icon={User}
          autoComplete="family-name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthField
          id="profile-email"
          isRequired
          label="Email Address"
          icon={Mail}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          id="profile-phone"
          isRequired
          label="Phone Number"
          icon={Phone}
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <span className="text-[13.5px] font-medium text-neutral-700 block">Gender</span>
          <div className="flex gap-2 h-[54px] items-center" role="radiogroup" aria-label="Gender">
            {GENDERS.map((option) => {
              const isSelected = gender === option.value;
              return (
                <Button
                  key={option.value}
                  variant="unstyled"
                  size="auto"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    clearMessages();
                    setGender(option.value);
                  }}
                  className={`flex-1 h-full rounded-[16px] text-[13.5px] font-medium transition cursor-pointer border ${
                    isSelected
                      ? 'bg-[#01652f] text-white border-[#01652f] shadow-sm'
                      : 'bg-[#F4F6F8] text-neutral-700 border-[#E2E8F0] hover:bg-white'
                  }`}
                >
                  {option.label}
                </Button>
              );
            })}
          </div>
        </div>

        <AuthField
          id="profile-dob"
          label="Date of Birth"
          icon={CalendarDays}
          type="date"
          autoComplete="bday"
          max={new Date().toISOString().slice(0, 10)}
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
      </div>

      {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}
      {savedMsg && (
        <p className="text-xs text-[#01652f] font-semibold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          {savedMsg}
        </p>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
        <Button
          variant="unstyled"
          size="auto"
          type="button"
          disabled={!isDirty || isPending}
          onClick={() => {
            clearMessages();
            setFirstName(user.firstName);
            setLastName(user.lastName);
            setEmail(user.email);
            setPhone(user.phone);
            setGender(user.gender);
            setDob(user.dob ?? '');
          }}
          className="h-[50px] px-6 rounded-[16px] border border-[#DDD7CD] bg-white text-neutral-700 text-[14px] font-semibold hover:bg-neutral-50 transition disabled:opacity-50 disabled:cursor-default cursor-pointer"
        >
          Discard Changes
        </Button>
        <Button
          variant="unstyled"
          size="auto"
          type="submit"
          disabled={!isDirty || isPending}
          className="h-[50px] px-8 rounded-[16px] bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[14px] font-semibold shadow-md transition active:scale-95 cursor-pointer disabled:cursor-default"
        >
          {isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
