import React, { Suspense } from 'react';
import { SignupPageContent } from '@/components/account/SignupClient';

export default function SignupPage() {
  return (
    <Suspense>
      <SignupPageContent />
    </Suspense>
  );
}
