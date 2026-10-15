'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SpaProvider } from '@/providers/spa-provider';
import { CartProvider } from '@/providers/cart-provider';
import { Outlet } from '@/types/outlet.types';
import { SiteSettings } from '@/types/cms.types';

export default function Providers({
  children,
  outlets,
  settings,
}: {
  children: React.ReactNode;
  outlets: Outlet[];
  settings: SiteSettings;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SpaProvider outlets={outlets} settings={settings}>
        <CartProvider>{children}</CartProvider>
      </SpaProvider>
    </QueryClientProvider>
  );
}

