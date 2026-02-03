'use client';

import React, { ReactNode } from 'react';
import { AuthProvider, WidgetProvider } from '@/contexts';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <WidgetProvider>
        {children}
      </WidgetProvider>
    </AuthProvider>
  );
}
