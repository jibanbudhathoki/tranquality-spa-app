import React, { Suspense } from 'react';
import { MyBookingsPageContent } from '@/components/account/MyBookingsClient';

export default function MyBookingsPage() {
  return (
    <Suspense>
      <MyBookingsPageContent />
    </Suspense>
  );
}
