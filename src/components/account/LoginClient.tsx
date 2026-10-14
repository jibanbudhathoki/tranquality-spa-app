'use client';

import React from 'react';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import LoginFormCard from '@/components/account/LoginFormCard';

export function LoginPageContent() {
  return (
    <AccountPageLayout id="login-page-root">
      <LoginFormCard />
    </AccountPageLayout>
  );
}
