'use client';

import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SpaProvider } from '@/providers/spa-provider';
import { CartProvider } from '@/providers/cart-provider';
import { Outlet } from '@/types/outlet.types';

export default function Providers({ children, outlets }: { children: React.ReactNode; outlets: Outlet[] }) {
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
      <SpaProvider outlets={outlets}>
        <CartProvider>{children}</CartProvider>
      </SpaProvider>
    </QueryClientProvider>
  );
}

