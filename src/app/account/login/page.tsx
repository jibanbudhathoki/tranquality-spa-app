import React, { Suspense } from 'react';
import { LoginPageContent } from '@/components/account/LoginClient';

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageContent />
    </Suspense>
  );
}
