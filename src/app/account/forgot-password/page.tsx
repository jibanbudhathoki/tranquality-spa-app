import React from 'react';
import AccountPageLayout from '@/components/account/AccountPageLayout';
import ForgotPasswordFormCard from '@/components/account/ForgotPasswordFormCard';

export default function ForgotPasswordPage() {
  return (
    <AccountPageLayout id="forgot-password-page-root">
      <ForgotPasswordFormCard />
    </AccountPageLayout>
  );
}
