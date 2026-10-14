'use client';

import React from 'react';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import SignupFormCard from '@/components/account/SignupFormCard';

export function SignupPageContent() {
  return (
    <AccountPageLayout id="signup-page-root">
      <SignupFormCard />
    </AccountPageLayout>
  );
}
